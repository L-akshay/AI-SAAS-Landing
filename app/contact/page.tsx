'use client'

import type { Metadata } from 'next'
import { useState } from 'react'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="hero-section tw-min-h-screen tw-bg-black tw-text-white">
      <section className="hero-bg-gradient tw-flex tw-min-h-screen tw-w-full tw-place-content-center tw-px-[5%] tw-pb-20 tw-pt-36">
        <article className="tw-w-full tw-max-w-4xl">
          <div className="reveal-up tw-mb-10">
            <a href="/" className="footer-link tw-inline-flex tw-items-center tw-gap-2 tw-text-sm">
              <i className="bi bi-arrow-left" />
              <span>Pixaに戻る</span>
            </a>
          </div>

          <div className="tw-grid tw-grid-cols-1 lg:tw-grid-cols-2 tw-gap-10">
            {/* Left: info */}
            <div className="tw-flex tw-flex-col tw-gap-8">
              <div>
                <h1 className="tw-text-5xl tw-font-semibold tw-leading-tight max-md:tw-text-3xl">お問い合わせ</h1>
                <p className="tw-mt-4 tw-text-lg tw-text-gray-300 max-md:tw-text-base">
                  ご質問・ご意見・サポートのご要望など、お気軽にご連絡ください。通常2営業日以内にご返答いたします。
                </p>
              </div>

              <div className="tw-flex tw-flex-col tw-gap-5">
                <div className="tw-flex tw-items-start tw-gap-4">
                  <div className="tw-flex tw-h-10 tw-w-10 tw-flex-shrink-0 tw-items-center tw-justify-center tw-rounded-full tw-bg-[#1f2123] tw-text-lg">
                    <i className="bi bi-envelope-fill" />
                  </div>
                  <div>
                    <div className="tw-font-medium">メール</div>
                    <a href="mailto:support@pixa.example" className="footer-link tw-text-gray-400">
                      support@pixa.example
                    </a>
                  </div>
                </div>

                <div className="tw-flex tw-items-start tw-gap-4">
                  <div className="tw-flex tw-h-10 tw-w-10 tw-flex-shrink-0 tw-items-center tw-justify-center tw-rounded-full tw-bg-[#1f2123] tw-text-lg">
                    <i className="bi bi-twitter" />
                  </div>
                  <div>
                    <div className="tw-font-medium">Twitter</div>
                    <a href="https://twitter.com/pauls_freeman" target="_blank" rel="noopener noreferrer" className="footer-link tw-text-gray-400">
                      @pauls_freeman
                    </a>
                  </div>
                </div>

                <div className="tw-flex tw-items-start tw-gap-4">
                  <div className="tw-flex tw-h-10 tw-w-10 tw-flex-shrink-0 tw-items-center tw-justify-center tw-rounded-full tw-bg-[#1f2123] tw-text-lg">
                    <i className="bi bi-github" />
                  </div>
                  <div>
                    <div className="tw-font-medium">GitHub</div>
                    <a href="https://github.com/PaulleDemon/" target="_blank" rel="noopener noreferrer" className="footer-link tw-text-gray-400">
                      github.com/PaulleDemon
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="tw-rounded-xl tw-border tw-border-[#1f2123] tw-bg-[#080808]/80 tw-p-8 tw-shadow-xl max-md:tw-p-5">
              {submitted ? (
                <div className="tw-flex tw-h-full tw-flex-col tw-items-center tw-justify-center tw-gap-4 tw-py-10 tw-text-center">
                  <div className="tw-text-5xl tw-text-green-400">
                    <i className="bi bi-check-circle-fill" />
                  </div>
                  <h2 className="tw-text-2xl tw-font-semibold">送信完了しました</h2>
                  <p className="tw-text-gray-400">お問い合わせありがとうございます。2営業日以内にご返答いたします。</p>
                  <button
                    type="button"
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                    className="tw-mt-4 tw-rounded-md tw-border tw-border-white tw-px-6 tw-py-2 tw-text-sm hover:tw-bg-white hover:tw-text-black tw-transition-colors"
                  >
                    新しいお問い合わせ
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="tw-flex tw-flex-col tw-gap-5">
                  <div className="tw-flex tw-flex-col tw-gap-1.5">
                    <label htmlFor="name" className="tw-text-sm tw-text-gray-300">お名前 <span className="tw-text-red-400">*</span></label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="山田 太郎"
                      className="tw-rounded-md tw-border tw-border-[#1f2123] tw-bg-[#0f1011] tw-px-4 tw-py-2.5 tw-text-white tw-placeholder-gray-600 tw-outline-none focus:tw-border-gray-500 tw-transition-colors"
                    />
                  </div>

                  <div className="tw-flex tw-flex-col tw-gap-1.5">
                    <label htmlFor="email" className="tw-text-sm tw-text-gray-300">メールアドレス <span className="tw-text-red-400">*</span></label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="example@email.com"
                      className="tw-rounded-md tw-border tw-border-[#1f2123] tw-bg-[#0f1011] tw-px-4 tw-py-2.5 tw-text-white tw-placeholder-gray-600 tw-outline-none focus:tw-border-gray-500 tw-transition-colors"
                    />
                  </div>

                  <div className="tw-flex tw-flex-col tw-gap-1.5">
                    <label htmlFor="subject" className="tw-text-sm tw-text-gray-300">件名 <span className="tw-text-red-400">*</span></label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      className="tw-rounded-md tw-border tw-border-[#1f2123] tw-bg-[#0f1011] tw-px-4 tw-py-2.5 tw-text-white tw-outline-none focus:tw-border-gray-500 tw-transition-colors"
                    >
                      <option value="" disabled>件名を選択してください</option>
                      <option value="support">サポート・技術的な問題</option>
                      <option value="billing">ご請求・プランについて</option>
                      <option value="api">API・開発者向けお問い合わせ</option>
                      <option value="partnership">パートナーシップ・ビジネスのお問い合わせ</option>
                      <option value="other">その他</option>
                    </select>
                  </div>

                  <div className="tw-flex tw-flex-col tw-gap-1.5">
                    <label htmlFor="message" className="tw-text-sm tw-text-gray-300">メッセージ <span className="tw-text-red-400">*</span></label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="お問い合わせ内容をご記入ください..."
                      className="tw-rounded-md tw-border tw-border-[#1f2123] tw-bg-[#0f1011] tw-px-4 tw-py-2.5 tw-text-white tw-placeholder-gray-600 tw-outline-none focus:tw-border-gray-500 tw-transition-colors tw-resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn tw-mt-2 tw-flex tw-items-center tw-justify-center tw-gap-2 tw-py-3 tw-transition-transform tw-duration-300 hover:tw-scale-[1.02]"
                  >
                    <span>送信する</span>
                    <i className="bi bi-send-fill" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </article>
      </section>
    </main>
  )
}
