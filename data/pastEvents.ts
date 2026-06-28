import { PastEvent } from '@/types/event'

export const pastEvents: PastEvent[] = [
  {
    id: 'event-004',
    title: '【第四回】ルーキーなコーチ勉強会&飲み会',
    date: '2026-06-27',
    type: 'study',
    venue: '東京都千代田区内神田',
    attendees: 14,
    description: 'Coach Rookies第4回イベント。台風予報で申込26名から当日14名という波乱の幕開けでしたが、少人数だからこそ話せる深いお金の話ができ、参加者それぞれの状況にフィットした濃い時間になりました。「税理士コーチが教える！お金の残し方セミナー」をメインテーマに、個人事業主を中心としたお金の残し方を学びました。',
    sessions: [
      {
        title: 'オープニング＆アイスブレイク',
        speaker: {
          name: '主催者チーム',
          title: 'Coach Rookies'
        },
        description: '参加者同士の自己紹介と場の雰囲気づくり'
      },
      {
        title: '税理士コーチが教える！お金の残し方セミナー',
        speaker: {
          name: 'ゲストスピーカー',
          title: '税理士（税理士歴15年）'
        },
        description: '個人事業主を中心としたお金の残し方について、少人数だからこそ話せる深い内容を共有'
      },
      {
        title: '5分ピッタリ学び（失敗）シェア',
        speaker: {
          name: 'Yumiko、naru',
          title: ''
        },
        description: 'Yumikoさんからセミナーの打ち出し方の失敗から刺さる訴求ができるようになった話、naruから300万以上かけたのに誰にも使われなかったサービスの話をシェア'
      },
      {
        title: '求ム！こんな話！コーナー',
        speaker: {
          name: '参加者全員',
          title: ''
        },
        description: '集客の悩みが続出。Brightyで集客に成功しているコーチの事例（週1以上のマッチ、2ヶ月で15件マッチなど）を紹介'
      }
    ],
    learnings: [
      '個人事業主としてのお金の残し方の具体的なノウハウ',
      '成功談より失敗談の方が会場が一体になれる',
      '集客はみんな共通の悩み。成功事例を知ることが大事',
      'Brightyで週1以上マッチしているコーチや、2ヶ月で15件マッチの事例も'
    ],
    connections: [
      '台風の中集まった14名で濃い繋がりが生まれた',
      '休憩と飲み会こそがメインディッシュ。イベント本編より深い話が飛び出す',
      '2次会まで深く話し合い、共通言語を持った異業種交流会に'
    ],
    outcomes: [
      '少人数だからこそ各参加者の状況にフィットした学びを獲得',
      '失敗談シェアで会場の一体感が生まれた',
      '集客成功事例の共有で具体的なアクションが見えた'
    ],
    photos: [
      '/event_4/event4_party1.jpg',
      '/event_4/event4_party2.jpg',
      '/event_4/event4_party3.jpg'
    ],
    eventUrl: 'https://luma.com/4v6anb77'
  },
  {
    id: 'event-003',
    title: '【第三回】ルーキーなコーチ勉強会&飲み会',
    date: '2026-04-11',
    type: 'study',
    venue: '都内某所',
    attendees: 20,
    description: 'Coach Rookies第3回イベント。「オフラインイベントはいいぞ」をテーマに、リアルの場でコーチングを届ける価値と実践事例を共有しました。勉強会の後は懇親会も開催し、より深いネットワーキングが生まれました。',
    sessions: [
      {
        title: 'オープニング＆アイスブレイク',
        speaker: {
          name: '主催者チーム',
          title: 'Coach Rookies'
        },
        description: '参加者同士の自己紹介と場の雰囲気づくり'
      },
      {
        title: 'オフラインイベントはいいぞ',
        speaker: {
          name: '塚崎成寛',
          title: 'Brighty代表'
        },
        description: 'TOKYO STARTUP GATEWAY 2026での体験コーチング実施事例を共有。オンラインだけでは届かない層へのアプローチ方法を解説'
      },
      {
        title: 'ディスカッション＆交流タイム',
        speaker: {
          name: '参加者全員',
          title: ''
        },
        description: '学んだ内容をもとにディスカッションし、情報交換を実施'
      }
    ],
    learnings: [
      'オフラインイベントのコンバージョン率はSNSの約10倍（18.5%）',
      '「コーチングは自分に関係ない」という認識を体験で変えられる',
      '変化志向の高い参加者層への文脈選定が重要',
      '15〜20分のミニセッションでも価値を届けられる'
    ],
    connections: [
      'Coach Rookiesで誘ったコーチ仲間がTOKYO STARTUP GATEWAYで一緒に体験コーチングを実施',
      '4時間で40名の体験セッション、37名の新規ユーザー登録を獲得（CVR 18.5%）',
      '参加者同士でオフラインイベント企画の相談が生まれた'
    ],
    outcomes: [
      'オフラインでコーチングを届ける具体的な方法論を獲得',
      '「体験したら受けてみたくなった」という声の重要性を実感',
      '第4回イベントへの期待と参加意欲が高まった'
    ],
    photos: [
      '/event_3/event3_group.jpg',
      '/event_3/event3_session.jpg',
      '/event_3/event3_slide1.png',
      '/event_3/event3_slide2.png',
      '/event_3/event3_slide3.png',
      '/event_3/event3_slide4.png'
    ],
    eventUrl: 'https://luma.com/ow2o5shq'
  },
  {
    id: 'event-002',
    title: '【第二回】ルーキーなコーチ勉強会&飲み会',
    date: '2026-02-07',
    type: 'study',
    venue: '都内某所',
    attendees: 18,
    description: 'Coach Rookies第2回イベント。「あなたのプロフィールを書き出すヒント」をテーマに、自己紹介が苦手な人でも"らしさ"を言葉にできるようワークショップを開催しました。勉強会の後は懇親会も開催し、より深いネットワーキングが生まれました。',
    sessions: [
      {
        title: 'オープニング＆アイスブレイク',
        speaker: {
          name: '主催者チーム',
          title: 'Coach Rookies'
        },
        description: '参加者同士の自己紹介と場の雰囲気づくり'
      },
      {
        title: 'プロフィール作成のコツ紹介',
        speaker: {
          name: '佐久間徹',
          title: '講師'
        },
        description: '自己紹介が苦手な人でも"らしさ"を言葉にするためのヒントを共有'
      },
      {
        title: 'ディスカッション＆交流タイム',
        speaker: {
          name: '参加者全員',
          title: ''
        },
        description: '学んだ内容をもとにディスカッションし、情報交換を実施'
      }
    ],
    learnings: [
      '自分の"らしさ"を言語化することの大切さ',
      'プロフィール作成は自己理解を深めるプロセスでもある',
      '他者からのフィードバックで新たな強みを発見できる',
      '新米コーチ同士だからこそ共感し合える悩みがある'
    ],
    connections: [
      '18名の新米コーチが集結し、活発な交流が生まれた',
      '懇親会でより深い関係性が構築された',
      'プロフィール作成の相互フィードバックグループが誕生'
    ],
    outcomes: [
      '参加者それぞれが自分らしいプロフィールの土台を作成',
      '継続的な学び合いのコミュニティが強化された',
      '第3回イベントへの期待と参加意欲が高まった'
    ],
    photos: [
      '/event_2/event2_group.jpg',
      '/event_2/event2_session.jpg',
      '/event_2/event2_party.jpg'
    ],
    eventUrl: 'https://luma.com/hoq9vs5k'
  },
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
    photos: [
      '/event_1/event1_presentation.jpg',
      '/event_1/event1_party.jpg'
    ],
    eventUrl: 'https://coach-rookies001.peatix.com/view'
  }
]