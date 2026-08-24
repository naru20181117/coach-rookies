import type { Metadata } from 'next'
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: '仲間と新しい挑戦を形にするコーチコミュニティ｜コーチルーキーズ',
    template: `%s｜${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: absoluteUrl('/'),
  },
  authors: [{ name: SITE_NAME, url: absoluteUrl('/') }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'コーチング',
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
  keywords: [
    'コーチ イベント',
    'コーチング イベント',
    '駆け出し コーチ',
    'コーチ 集客',
    'コーチ 売上',
    'コーチングスクール 卒業後',
    'コーチ 交流会',
    'コーチ 勉強会',
    'コーチング 東京',
    'ルーキーコーチ',
    'コーチ コミュニティ',
    'コーチ コラボレーション',
  ],
  openGraph: {
    title:
      '仲間と新しい企画や事業を形にするコーチコミュニティ｜コーチルーキーズ',
    description:
      '興味や強みを持ち寄り、ネットワークを広げ、コラボレーションや新しい事業を仲間と形にするコミュニティです。',
    type: 'website',
    url: absoluteUrl('/'),
    locale: 'ja_JP',
    siteName: SITE_NAME,
    // 🧠 視覚的階層・認知負荷の最小化：名称と対象者を最優先で伝える文字主体のOGP。
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'コーチルーキーズ｜強みを持ち寄り、仲間と新しい企画や事業を形にするコミュニティ',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      '仲間と新しい企画や事業を形にするコーチコミュニティ｜コーチルーキーズ',
    description:
      '強みを掛け合わせ、コラボレーションや新しい事業を形にするルーキーコーチのコミュニティです。',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: [{ url: '/apple-icon.png', type: 'image/png', sizes: '180x180' }],
  },
  manifest: '/manifest.webmanifest',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
