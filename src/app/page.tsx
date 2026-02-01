'use client';

import { useState } from 'react';

export default function Home() {
  const [lang, setLang] = useState<'ja' | 'en'>('ja');

  const content = {
    ja: {
      nav: {
        home: 'ホーム',
        services: 'サービス',
        about: '会社概要',
        contact: 'お問い合わせ',
      },
      hero: {
        title: 'SAP導入・運用の',
        titleHighlight: 'プロフェッショナル',
        subtitle: 'お客様のビジネス変革を、確かな技術と経験でサポートします',
        cta: 'お問い合わせ',
      },
      services: {
        title: 'サービス',
        subtitle: '豊富な経験と専門知識で、お客様のSAP活用を支援します',
        items: [
          {
            title: 'SAP導入支援',
            description: 'SAP S/4HANA、SAP Business One等の新規導入から、既存システムからの移行まで、お客様のニーズに合わせた最適なソリューションをご提案します。',
            icon: '🚀',
          },
          {
            title: 'SAP運用保守',
            description: '導入後の安定稼働をサポート。障害対応、パフォーマンス最適化、定期的なヘルスチェックで、お客様のシステムを守ります。',
            icon: '🔧',
          },
          {
            title: 'SAP開発・カスタマイズ',
            description: 'ABAP開発、Fioriアプリ開発、インターフェース構築など、お客様の業務要件に合わせたカスタマイズを実現します。',
            icon: '💻',
          },
          {
            title: 'コンサルティング',
            description: 'SAP導入検討から、業務プロセス改善、DX推進まで、経験豊富なコンサルタントがお客様のビジネス課題を解決します。',
            icon: '📊',
          },
        ],
      },
      about: {
        title: '会社概要',
        company: '合同会社Roger Consulting',
        items: [
          { label: '会社名', value: '合同会社Roger Consulting' },
          { label: '所在地', value: '〒142-0062 東京都品川区小山３−１５−２' },
          { label: '事業内容', value: 'SAP関連サービスの提供（導入支援、運用保守、開発、コンサルティング）' },
        ],
      },
      contact: {
        title: 'お問い合わせ',
        subtitle: 'SAP導入・運用に関するご相談は、お気軽にお問い合わせください',
        form: {
          name: 'お名前',
          email: 'メールアドレス',
          company: '会社名',
          message: 'お問い合わせ内容',
          submit: '送信する',
        },
      },
      footer: {
        copyright: '© 2025 合同会社Roger Consulting. All rights reserved.',
      },
    },
    en: {
      nav: {
        home: 'Home',
        services: 'Services',
        about: 'About',
        contact: 'Contact',
      },
      hero: {
        title: 'SAP Implementation & Operations',
        titleHighlight: 'Professionals',
        subtitle: 'Supporting your business transformation with proven expertise and experience',
        cta: 'Contact Us',
      },
      services: {
        title: 'Services',
        subtitle: 'We support your SAP utilization with extensive experience and expertise',
        items: [
          {
            title: 'SAP Implementation',
            description: 'From new implementations of SAP S/4HANA and SAP Business One to migrations from existing systems, we propose optimal solutions tailored to your needs.',
            icon: '🚀',
          },
          {
            title: 'SAP Operations & Maintenance',
            description: 'Supporting stable operations after implementation. We protect your systems with incident response, performance optimization, and regular health checks.',
            icon: '🔧',
          },
          {
            title: 'SAP Development & Customization',
            description: 'We deliver customizations tailored to your business requirements, including ABAP development, Fiori app development, and interface construction.',
            icon: '💻',
          },
          {
            title: 'Consulting',
            description: 'From SAP implementation planning to business process improvement and DX promotion, our experienced consultants solve your business challenges.',
            icon: '📊',
          },
        ],
      },
      about: {
        title: 'Company Overview',
        company: 'Roger Consulting LLC',
        items: [
          { label: 'Company Name', value: 'Roger Consulting LLC (合同会社Roger Consulting)' },
          { label: 'Address', value: '3-15-2 Koyama, Shinagawa-ku, Tokyo 142-0062, Japan' },
          { label: 'Business', value: 'SAP-related services (Implementation, Operations, Development, Consulting)' },
        ],
      },
      contact: {
        title: 'Contact Us',
        subtitle: 'Feel free to contact us for any SAP implementation or operations inquiries',
        form: {
          name: 'Name',
          email: 'Email',
          company: 'Company',
          message: 'Message',
          submit: 'Submit',
        },
      },
      footer: {
        copyright: '© 2025 Roger Consulting LLC. All rights reserved.',
      },
    },
  };

  const t = content[lang];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <span className="text-xl font-bold text-blue-900">Roger Consulting</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 transition">{t.nav.home}</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition">{t.nav.services}</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 transition">{t.nav.about}</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition">{t.nav.contact}</a>
              <button
                onClick={() => setLang(lang === 'ja' ? 'en' : 'ja')}
                className="px-3 py-1 border border-blue-600 text-blue-600 rounded hover:bg-blue-600 hover:text-white transition"
              >
                {lang === 'ja' ? 'EN' : '日本語'}
              </button>
            </div>
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setLang(lang === 'ja' ? 'en' : 'ja')}
                className="px-3 py-1 border border-blue-600 text-blue-600 rounded text-sm"
              >
                {lang === 'ja' ? 'EN' : '日本語'}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              {t.hero.title}
              <br />
              <span className="text-blue-300">{t.hero.titleHighlight}</span>
            </h1>
            <p className="text-xl sm:text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
              {t.hero.subtitle}
            </p>
            <a
              href="#contact"
              className="inline-block bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition shadow-lg"
            >
              {t.hero.cta}
            </a>
          </div>
        </div>
        <div className="h-16 bg-gradient-to-b from-transparent to-white"></div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t.services.title}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t.services.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {t.services.items.map((service, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition border border-gray-100"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t.about.title}</h2>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-8 sm:p-12 max-w-3xl mx-auto">
            <div className="space-y-6">
              {t.about.items.map((item, index) => (
                <div key={index} className="flex flex-col sm:flex-row sm:items-start border-b border-gray-100 pb-4 last:border-0">
                  <div className="sm:w-1/3 font-semibold text-gray-700 mb-1 sm:mb-0">{item.label}</div>
                  <div className="sm:w-2/3 text-gray-900">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{t.contact.title}</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t.contact.subtitle}</p>
          </div>
          <div className="max-w-xl mx-auto">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t.contact.form.name}</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t.contact.form.email}</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t.contact.form.company}</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">{t.contact.form.message}</label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                {t.contact.form.submit}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <span className="text-xl font-bold">Roger Consulting</span>
            </div>
            <div className="text-gray-400 text-sm">
              {t.footer.copyright}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
