import { PastEvent } from '@/types/event'

export const pastEvents: PastEvent[] = [
  {
    id: 'event-001',
    title: '【第一回】ルーキーなコーチを集めた勉強会&飲み会',
    date: '2024-11-30',
    type: 'networking',
    venue: '都内会議室＆居酒屋',
    attendees: 15,
    description: 'Coach Rookies記念すべき第1回イベント。「ルーキーだからこそ集まって学ぼう！」をテーマに、新米コーチが集まり学びと交流を深めました。勉強会の後は飲み会も開催し、より深い繋がりが生まれました。',
    sessions: [
      {
        title: 'オープニング：Coach Rookiesの想い',
        speaker: {
          name: '主催者チーム',
          title: 'Coach Rookies'
        },
        description: '新米コーチが安心して学び、成長できるコミュニティを作りたいという想いを共有'
      },
      {
        title: 'アイスブレイク：コーチになった理由',
        speaker: {
          name: '参加者全員',
          title: ''
        },
        description: '参加者それぞれがコーチングを始めたきっかけや目標を語り合う'
      },
      {
        title: 'ミニワークショップ：初心者が陥りやすい罠',
        speaker: {
          name: 'ゲストコーチ',
          title: 'プロフェッショナルコーチ'
        },
        description: '新米コーチが陥りやすい失敗パターンと、その対処法を実例を交えて解説'
      },
      {
        title: '実践セッション：相互コーチング体験',
        speaker: {
          name: '参加者全員',
          title: ''
        },
        description: 'ペアになって15分ずつのミニコーチングセッションを実践'
      }
    ],
    learnings: [
      '新米コーチ同士だからこそ、素直に悩みを共有できる安心感があった',
      '失敗を恐れずにチャレンジすることの大切さを学んだ',
      'コーチングスキルは実践を重ねることでしか身につかないことを実感',
      '同じ志を持つ仲間の存在が、モチベーション維持に繋がることがわかった'
    ],
    connections: [
      'コミュニティプラットフォームを立ち上げ',
      '練習パートナーのペアが4組成立',
      '飲み会でより深い交流ができ、今後も定期的に集まることを約束'
    ],
    outcomes: [
      '月1回の定期勉強会開催が決定',
      'オンライン練習会も週1回開催することに',
      '次回は「傾聴」をテーマにした実践的なワークショップを企画'
    ],
    eventUrl: 'https://coach-rookies001.peatix.com/view'
  }
]