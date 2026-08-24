export const SITE_NAME = 'コーチルーキーズ'
export const SITE_URL = 'https://rookies.brighty.site'

export const SITE_DESCRIPTION =
  'コーチングの基礎を学び、これから実績・集客・売上を伸ばしたいルーキーコーチ向け。2ヶ月に1回、東京で開催するオフライン勉強会・交流イベントです。苦労や失敗を共有し、活動中の仲間と一緒に成長できます。'

export const absoluteUrl = (path = '/') => new URL(path, SITE_URL).toString()
