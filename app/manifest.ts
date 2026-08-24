import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'コーチルーキーズ',
    short_name: 'コーチルーキーズ',
    description:
      '実績・集客・売上を伸ばしたいルーキーコーチ向けオフライン勉強会・交流イベント',
    start_url: '/',
    display: 'standalone',
    background_color: '#fff9f1',
    theme_color: '#ff6b35',
    icons: [
      {
        src: '/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
