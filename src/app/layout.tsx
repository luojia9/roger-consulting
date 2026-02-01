import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "合同会社Roger Consulting | SAP導入・運用支援",
  description: "合同会社Roger ConsultingはSAP導入支援、運用保守、開発、コンサルティングサービスを提供する東京のSAP専門企業です。",
  keywords: ["SAP", "導入支援", "コンサルティング", "S/4HANA", "ABAP", "Fiori", "東京", "日本"],
  openGraph: {
    title: "合同会社Roger Consulting | SAP導入・運用支援",
    description: "お客様のビジネス変革を、確かな技術と経験でサポートします",
    locale: "ja_JP",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="scroll-smooth">
      <body className={notoSansJP.className}>{children}</body>
    </html>
  );
}
