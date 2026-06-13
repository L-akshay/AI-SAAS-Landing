import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal/LegalPage'

export const metadata: Metadata = {
  title: '私たちについて - Pixa',
  description: 'Pixaのミッションとチームについて。',
}

export default function AboutPage() {
  return (
    <LegalPage
      title="私たちについて"
      updated="2026年6月12日"
      intro="Pixaは、すべてのAIモデルをひとつのプラットフォームに集約し、誰もが最先端のAI技術を簡単に活用できる世界を目指して生まれました。"
      sections={[
        {
          heading: '私たちのミッション',
          body: '複数のAIサブスクリプションの管理や、各プラットフォームを行き来する手間をなくすこと。Pixaは、GPT-4、Claude、Gemini、Llamaなど主要なAIモデルを一元管理できるシームレスなインターフェースを提供します。',
        },
        {
          heading: 'プロダクト',
          body: 'Pixaプレイグラウンドでは、テキスト生成・画像生成・コード生成・PDF生成・音楽生成など多彩なAI機能を試すことができます。リアルタイムWeb検索、多言語対応、プロンプトライブラリなど、生産性を高める機能も充実しています。',
        },
        {
          heading: 'APIプラットフォーム',
          body: 'Pixa APIは、開発者が自社アプリケーションに高度なAI機能を簡単に組み込めるよう設計されています。JSON、HTML、Markdown、プレーンテキストに対応した柔軟なエンドポイントを提供します。',
        },
        {
          heading: '私たちの価値観',
          body: 'シンプルさ・透明性・アクセシビリティを大切にしています。高額な複数のサブスクリプションを一本化し、あらゆる規模のチームや個人がAIの恩恵を受けられるよう努めています。',
        },
        {
          heading: '受賞・実績',
          body: 'Pixaは世界中の20,000名以上のユーザーに利用されており、スタートアップから大企業まで幅広いチームのAI活用を支援しています。',
        },
        {
          heading: 'お問い合わせ',
          body: 'Pixaに関するご質問やお問い合わせは、お問い合わせページよりお気軽にご連絡ください。',
        },
      ]}
    />
  )
}
