import type { Metadata } from 'next'
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/lib/site'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: '駆け出しコーチ向けイベント・交流会｜コーチルーキーズ',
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
  ],
  openGraph: {
    title: '実績を伸ばしたいルーキーコーチへ｜コーチルーキーズ',
    description:
      '基礎を学び、これから実績・集客・売上を伸ばしたいコーチへ。2ヶ月に1回、東京でオフライン開催する勉強会・交流イベントです。',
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
        alt: 'コーチルーキーズ｜実績を伸ばしたいルーキーコーチ向けオフライン勉強会・交流イベント',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '実績を伸ばしたいルーキーコーチへ｜コーチルーキーズ',
    description:
      '2ヶ月に1回、東京で開催するルーキーコーチ向けオフライン勉強会・交流イベントです。',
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
