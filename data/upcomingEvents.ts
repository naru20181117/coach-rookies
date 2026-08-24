export interface UpcomingEvent {
  id: string
  edition: number
  title: string
  shortTitle: string
  date: string
  startAt: string
  endAt: string
  dateDisplay: string
  time: string
  venue: string
  theme: string
  price: string
  eventUrl: string
}

// 次回イベント
export const nextEvent: UpcomingEvent = {
  id: 'event-006',
  edition: 6,
  title: '第6回ルーキーなコーチ勉強会&飲み会',
  shortTitle: '第6回',
  date: '2026-10-31',
  startAt: '2026-10-31T14:30:00+09:00',
  endAt: '2026-10-31T17:00:00+09:00',
  dateDisplay: '2026年10月31日（土）',
  time: '14:30〜17:00',
  venue: '東京都内',
  theme: '苦労や失敗も持ち寄り、みんなで次の一歩を考える場',
  price: '参加費: 1,500円（会場費）+ 懇親会費: 実費',
  eventUrl: 'https://luma.com/3guqanzn',
}

// 統計情報
export const communityStats = {
  // 第1〜4回67名 + 第5回21名 = 延べ88名をもとに保守的に表示
  participantCount: '85名+',
  eventsHeld: nextEvent.edition - 1,
}
