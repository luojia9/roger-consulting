"""
Change FI Document Header Text in SAP S/4HANA Cloud (GROW)
using Communication Scenario SAP_COM_0002 (Finance – Posting Integration).

This script uses the Journal Entry – Change (Asynchronous) SOAP API
(JournalEntryBulkChangeRequest_In) to update the header text of an
existing FI document.

Prerequisites:
    1. Communication Arrangement for SAP_COM_0002 configured in your
       SAP S/4HANA Cloud tenant with a communication user.
    2. Download the WSDL for "Journal Entry - Change (Asynchronous)"
       from the Communication Arrangement's Inbound Services section
       and place it in this directory as "JournalEntryBulkChangeRequest_In.wsdl".
       Alternatively, set SAP_WSDL_PATH env var to point to the file.
    3. Install dependencies: pip install -r requirements.txt
    4. Copy .env.example to .env and fill in your credentials.

Usage:
    python change_header_text.py \\
        --company-code 1000 \\
        --fiscal-year 2026 \\
        --document-number 0100000001 \\
        --new-text "Updated header text"

    Or use as a library:
        from change_header_text import change_fi_header_text
        change_fi_header_text("1000", "2026", "0100000001", "New text")
"""

import argparse
import logging
import os
import sys
import uuid
from datetime import datetime, timezone

import requests
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------

SAP_HOST = os.getenv("SAP_HOST", "")  # e.g. https://my12345-api.s4hana.cloud.sap
SAP_COMM_USER = os.getenv("SAP_COMM_USER", "")
SAP_COMM_PASSWORD = os.getenv("SAP_COMM_PASSWORD", "")
SAP_WSDL_PATH = os.getenv(
    "SAP_WSDL_PATH",
    os.path.join(os.path.dirname(__file__), "JournalEntryBulkChangeRequest_In.wsdl"),
)

# SOAP endpoint path – appended to SAP_HOST when using raw XML mode.
# The exact path comes from your Communication Arrangement; this is the
# typical default for the Journal Entry Change inbound service.
SOAP_ENDPOINT_PATH = os.getenv(
    "SAP_SOAP_ENDPOINT_PATH",
    "/sap/bc/srt/scs_ext/sap/journalentrybulkchangereques",
)

# XML namespace for the Journal Entry SOAP API
SFIN_NS = "http://sap.com/xi/SAPSCORE/SFIN"
SXDM_NS = "http://sap.com/xi/SAPGlobal/GDT"

# ---------------------------------------------------------------------------
# Approach 1 – Using zeep (recommended when WSDL is available)
# ---------------------------------------------------------------------------


def change_fi_header_text_zeep(
    company_code: str,
    fiscal_year: str,
    accounting_document: str,
    new_header_text: str,
) -> None:
    """Change FI document header text using the zeep SOAP client.

    Requires the WSDL file downloaded from your Communication Arrangement.
    """
    try:
        from zeep import Client
        from zeep.transports import Transport
    except ImportError:
        logger.error("zeep is not installed. Run: pip install zeep")
        raise

    if not os.path.isfile(SAP_WSDL_PATH):
        raise FileNotFoundError(
            f"WSDL file not found at {SAP_WSDL_PATH}. "
            "Download it from your Communication Arrangement's Inbound Services."
        )

    _validate_config()

    session = requests.Session()
    session.auth = (SAP_COMM_USER, SAP_COMM_PASSWORD)
    session.verify = True
    transport = Transport(session=session)

    client = Client(SAP_WSDL_PATH, transport=transport)

    # Override the endpoint address from the WSDL with the actual tenant URL
    service_url = f"{SAP_HOST.rstrip('/')}{SOAP_ENDPOINT_PATH}"
    client.service._binding_options["address"] = service_url

    msg_id = str(uuid.uuid4())
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    # Build the request payload using zeep types.
    # The exact type names come from the WSDL; common structure shown below.
    payload = {
        "MessageHeader": {
            "ID": msg_id,
            "CreationDateTime": now,
        },
        "JournalEntryHeader": [
            {
                "MessageHeader": {
                    "ID": msg_id,
                    "CreationDateTime": now,
                },
                "HeaderKey": {
                    "AccountingDocument": accounting_document,
                    "CompanyCode": company_code,
                    "FiscalYear": fiscal_year,
                },
                "DocumentHeaderTextChange": {
                    "DocumentHeaderText": new_header_text,
                    "FieldValueChangeIsRequested": True,
                },
            }
        ],
    }

    logger.info(
        "Sending change request for document %s / %s / %s via zeep",
        company_code,
        fiscal_year,
        accounting_document,
    )

    try:
        client.service.JournalEntryBulkChangeRequestMessage_In(**payload)
    except Exception:
        # zeep may raise if the operation name differs in your WSDL.
        # Inspect available operations with:  python -m zeep <wsdl_path>
        logger.warning(
            "Operation name mismatch – retrying with generic service call"
        )
        # Fallback: call the first available operation
        service = client.service
        operations = [
            op
            for op in dir(service)
            if not op.startswith("_") and callable(getattr(service, op, None))
        ]
        if operations:
            getattr(service, operations[0])(**payload)
        else:
            raise

    logger.info("Change request sent successfully (asynchronous).")
    print(
        "Change request sent. Check the Message Dashboard app in SAP Fiori "
        "launchpad for the processing result."
    )


# ---------------------------------------------------------------------------
# Approach 2 – Raw XML via requests (no WSDL required)
# ---------------------------------------------------------------------------

SOAP_ENVELOPE_TEMPLATE = """\
<?xml version="1.0" encoding="UTF-8"?>
<soapenv:Envelope
    xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
    xmlns:sfin="{sfin_ns}">
  <soapenv:Header/>
  <soapenv:Body>
    <sfin:JournalEntryBulkChangeRequestMessage>
      <MessageHeader>
        <ID>{msg_id}</ID>
        <CreationDateTime>{timestamp}</CreationDateTime>
      </MessageHeader>
      <JournalEntryHeader>
        <MessageHeader>
          <ID>{msg_id}</ID>
          <CreationDateTime>{timestamp}</CreationDateTime>
        </MessageHeader>
        <HeaderKey>
          <AccountingDocument>{accounting_document}</AccountingDocument>
          <CompanyCode>{company_code}</CompanyCode>
          <FiscalYear>{fiscal_year}</FiscalYear>
        </HeaderKey>
        <DocumentHeaderTextChange>
          <DocumentHeaderText>{new_header_text}</DocumentHeaderText>
          <FieldValueChangeIsRequested>true</FieldValueChangeIsRequested>
        </DocumentHeaderTextChange>
      </JournalEntryHeader>
    </sfin:JournalEntryBulkChangeRequestMessage>
  </soapenv:Body>
</soapenv:Envelope>"""


def change_fi_header_text_raw(
    company_code: str,
    fiscal_year: str,
    accounting_document: str,
    new_header_text: str,
) -> requests.Response:
    """Change FI document header text by posting raw SOAP XML.

    This approach does not require a local WSDL file.
    """
    _validate_config()

    msg_id = str(uuid.uuid4())
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    body = SOAP_ENVELOPE_TEMPLATE.format(
        sfin_ns=SFIN_NS,
        msg_id=msg_id,
        timestamp=now,
        accounting_document=_escape_xml(accounting_document),
        company_code=_escape_xml(company_code),
        fiscal_year=_escape_xml(fiscal_year),
        new_header_text=_escape_xml(new_header_text),
    )

    url = f"{SAP_HOST.rstrip('/')}{SOAP_ENDPOINT_PATH}"

    headers = {
        "Content-Type": "text/xml; charset=utf-8",
        "SOAPAction": (
            "http://sap.com/xi/SAPSCORE/SFIN/"
            "JournalEntryBulkChangeRequestMessage_In"
        ),
    }

    logger.info(
        "Sending raw SOAP request to %s for document %s / %s / %s",
        url,
        company_code,
        fiscal_year,
        accounting_document,
    )

    response = requests.post(
        url,
        data=body.encode("utf-8"),
        headers=headers,
        auth=(SAP_COMM_USER, SAP_COMM_PASSWORD),
        timeout=120,
    )

    if response.status_code == 200 or response.status_code == 202:
        logger.info("Change request accepted (HTTP %s).", response.status_code)
        print(
            "Change request sent. Check the Message Dashboard app in SAP Fiori "
            "launchpad for the processing result."
        )
    else:
        logger.error(
            "Request failed with HTTP %s:\n%s",
            response.status_code,
            response.text,
        )
        print(f"ERROR: HTTP {response.status_code}")
        print(response.text)

    return response


# ---------------------------------------------------------------------------
# Convenience wrapper
# ---------------------------------------------------------------------------


def change_fi_header_text(
    company_code: str,
    fiscal_year: str,
    accounting_document: str,
    new_header_text: str,
    *,
    use_zeep: bool = False,
) -> None:
    """Change the header text of an FI document in SAP S/4HANA Cloud.

    Args:
        company_code: SAP company code (e.g. "1000").
        fiscal_year: Fiscal year of the document (e.g. "2026").
        accounting_document: Document number (e.g. "0100000001").
        new_header_text: The new header text to set (max 25 chars).
        use_zeep: If True, use zeep with local WSDL; otherwise use raw XML.
    """
    if len(new_header_text) > 25:
        raise ValueError(
            f"Header text exceeds 25 characters ({len(new_header_text)}). "
            "SAP limits DocumentHeaderText to 25 characters."
        )

    if use_zeep:
        change_fi_header_text_zeep(
            company_code, fiscal_year, accounting_document, new_header_text
        )
    else:
        change_fi_header_text_raw(
            company_code, fiscal_year, accounting_document, new_header_text
        )


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def _validate_config() -> None:
    missing = []
    if not SAP_HOST:
        missing.append("SAP_HOST")
    if not SAP_COMM_USER:
        missing.append("SAP_COMM_USER")
    if not SAP_COMM_PASSWORD:
        missing.append("SAP_COMM_PASSWORD")
    if missing:
        raise EnvironmentError(
            f"Missing required environment variables: {', '.join(missing)}. "
            "Copy .env.example to .env and fill in your SAP credentials."
        )


def _escape_xml(value: str) -> str:
    """Escape special XML characters in user-provided values."""
    return (
        value.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
        .replace("'", "&apos;")
    )


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Change FI document header text in SAP S/4HANA Cloud (GROW)"
    )
    parser.add_argument(
        "--company-code", required=True, help="SAP Company Code (e.g. 1000)"
    )
    parser.add_argument(
        "--fiscal-year", required=True, help="Fiscal year (e.g. 2026)"
    )
    parser.add_argument(
        "--document-number",
        required=True,
        help="Accounting document number (e.g. 0100000001)",
    )
    parser.add_argument(
        "--new-text",
        required=True,
        help="New header text (max 25 characters)",
    )
    parser.add_argument(
        "--use-zeep",
        action="store_true",
        default=False,
        help="Use zeep SOAP client with local WSDL instead of raw XML",
    )
    parser.add_argument(
        "--verbose", "-v", action="store_true", help="Enable verbose logging"
    )
    args = parser.parse_args()

    logging.basicConfig(
        level=logging.DEBUG if args.verbose else logging.INFO,
        format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
    )

    change_fi_header_text(
        company_code=args.company_code,
        fiscal_year=args.fiscal_year,
        accounting_document=args.document_number,
        new_header_text=args.new_text,
        use_zeep=args.use_zeep,
    )


if __name__ == "__main__":
    main()
