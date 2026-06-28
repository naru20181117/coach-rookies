export interface UpcomingEvent {
  id: string
  title: string
  shortTitle: string
  date: string
  dateDisplay: string
  time: string
  venue: string
  theme: string
  price: string
  eventUrl: string
}

// 次回イベント
export const nextEvent: UpcomingEvent = {
  id: 'event-005',
  title: '第5回ルーキーなコーチ勉強会&飲み会',
  shortTitle: '第5回',
  date: '2026-08-23',
  dateDisplay: '2026年8月23日（日）',
  time: '14:30〜17:00',
  venue: '東京都内',
  theme: 'AI時代を生き抜くコーチたちの学びと挑戦の場',
  price: '参加費: 1,500円（会場費）+ 懇親会費: 約5,000円',
  eventUrl: 'https://luma.com/1gg82ft0',
}

// 次々回イベント
export const futureEvent: UpcomingEvent = {
  id: 'event-006',
  title: '第6回ルーキーなコーチ勉強会&飲み会',
  shortTitle: '第6回',
  date: '2026-10-31',
  dateDisplay: '2026年10月31日（土）',
  time: '14:30〜17:00',
  venue: '東京都内',
  theme: 'AI時代を生き抜くコーチたちの学びと挑戦の場',
  price: '参加費: 1,500円（会場費）+ 懇親会費: 約5,000円',
  eventUrl: 'https://luma.com/3guqanzn',
}

// 統計情報
// 累計参加者: 第1回15名 + 第2回18名 + 第3回20名 + 第4回14名 = 67名
export const communityStats = {
  memberCount: '65名+',
  eventsHeld: 4,
  nextEventDate: '8/23',
}
