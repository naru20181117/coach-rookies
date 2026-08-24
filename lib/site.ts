export const SITE_NAME = 'コーチルーキーズ'
export const SITE_URL = 'https://rookies.brighty.site'

export const SITE_DESCRIPTION =
  '興味や強みを持ち寄り、ネットワークを広げ、コラボレーションや新しい事業を仲間と形にするルーキーコーチのコミュニティ。2ヶ月に1回、東京でオフラインイベントを開催しています。'

export const absoluteUrl = (path = '/') => new URL(path, SITE_URL).toString()
