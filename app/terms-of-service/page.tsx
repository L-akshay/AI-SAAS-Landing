import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/LegalPage'

export const metadata: Metadata = {
  title: '利用規約 - Pixa',
  description: 'Pixaの利用規約。',
}

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="利用規約"
      updated="2026年6月12日"
      intro="この利用規約は、Pixaへのアクセスおよび使用を規定するものです。Pixaを使用することにより、これらの規約に同意したものとみなします。"
      sections={[
        {
          heading: 'サービスの利用',
          body: 'Pixaは、本規約、適用される法律、および製品に表示される利用ポリシーやプランの制限に準拠した範囲でのみ使用できます。',
        },
        {
          heading: 'アカウント',
          body: 'お客様は、アカウントの認証情報の機密性を維持し、アカウント上で発生するすべての活動に責任を負います。',
        },
        {
          heading: '禁止事項',
          body: 'Pixaを使用して、法律に違反すること、権利を侵害すること、有害なコンテンツを生成すること、不正アクセスを試みること、サービスを妨害すること、または安全システムやレート制限システムを回避することは禁止されています。',
        },
        {
          heading: 'コンテンツ',
          body: 'お客様は、適用される法律および第三者の権利に従い、送信したコンテンツおよびお客様のために生成された出力に対する権利を保持します。生成された出力の使用方法についてはお客様の責任となります。',
        },
        {
          heading: 'サブスクリプションと請求',
          body: '有料プランは、チェックアウト時に表示される請求条件に従って更新されます。法律で義務付けられている場合または明示的に記載されている場合を除き、料金は返金されません。',
        },
        {
          heading: '免責事項',
          body: 'Pixaは「現状のまま」「利用可能な状態で」提供されます。AIの出力は不正確、不完全、またはお客様の意図する使用に適さない場合があります。',
        },
        {
          heading: 'お問い合わせ',
          body: '本規約に関するご質問は、legal@pixa.example までお問い合わせください。',
        },
      ]}
    />
  )
}
