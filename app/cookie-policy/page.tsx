import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/LegalPage'

export const metadata: Metadata = {
  title: 'Cookieポリシー - Pixa',
  description: 'PixaのCookieポリシー。',
}

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookieポリシー"
      updated="2026年6月12日"
      intro="このCookieポリシーは、PixaがウェブサイトおよびサービスにおいてCookieおよび類似技術をどのように使用するかを説明しています。"
      sections={[
        {
          heading: 'Cookieとは',
          body: 'Cookieとは、お客様のデバイスに保存される小さなテキストファイルです。類似技術には、ローカルストレージ、ピクセル、タグ、SDKなどが含まれます。',
        },
        {
          heading: 'Cookieの使用目的',
          body: 'ログイン状態の維持、テーマなどの設定の記憶、サービスの保護、パフォーマンスの測定、および製品の使用状況の把握のためにCookieを使用します。',
        },
        {
          heading: 'Cookieの種類',
          body: '必須Cookieはコア機能に必要です。分析用Cookieは製品の改善に役立ちます。設定用Cookieは言語やカラーモードなどの設定を記憶します。',
        },
        {
          heading: 'サードパーティのCookie',
          body: '一部のCookieは、ホスティング、支払い、分析、カスタマーサポート、またはセキュリティを支援する信頼できるプロバイダーによって設定される場合があります。',
        },
        {
          heading: 'Cookieの管理',
          body: 'ブラウザの設定からCookieを管理することができます。一部のCookieを無効にすると、サービスの一部の機能に影響が出る場合があります。',
        },
        {
          heading: '更新について',
          body: 'サービスおよび技術プロバイダーの変更に伴い、このCookieポリシーを更新することがあります。',
        },
        {
          heading: 'お問い合わせ',
          body: 'Cookieに関するご質問は、privacy@pixa.example までお問い合わせください。',
        },
      ]}
    />
  )
}
