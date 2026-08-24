import { ChevronDown } from 'lucide-react'

export const faqItems = [
  {
    question: 'どのくらいの経験があれば参加できますか？',
    answer:
      'コーチングの基礎を学び、すでに活動を始めている方を主な対象としています。完全未経験者向けのスクールではなく、それぞれの経験や強みを持ち寄り、仲間と新しい挑戦を動かす場です。',
  },
  {
    question: 'コーチングスクールに通っている途中でも参加できますか？',
    answer:
      '参加できます。基礎を学びながら実践を始めている方や、卒業後に活動を広げたい方も参加しています。コーチルーキーズはスクールではなく、同じ成長段階の仲間と出会い、経験を共有するコミュニティです。',
  },
  {
    question: 'どのようなコーチ向けのイベントですか？',
    answer:
      'コーチング経験がおおむね3年目までで、すでに活動を始めているルーキーコーチを中心としたイベントです。自分の興味や強みを仲間に開き、ネットワークを広げながら、コラボレーションや新しい事業を形にしたい方に向いています。',
  },
  {
    question: '開催頻度と場所を教えてください',
    answer:
      '2ヶ月に1回、東京都内でオフライン開催しています。勉強会の後には飲み会も行い、参加者同士がゆっくり話せる時間を設けています。',
  },
]

export default function FAQSection() {
  return (
    <section
      id="faq"
      className="bg-gray-50 py-16 md:py-24"
      aria-labelledby="faq-title"
    >
      <div className="container px-4 md:px-6">
        <div className="mb-10 text-center">
          <h2
            id="faq-title"
            className="text-3xl font-bold tracking-tight text-gray-800 md:text-4xl"
          >
            よくある質問
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            初めて参加を検討している方からよくいただく質問です。
          </p>
        </div>

        {/* 🧠 段階的開示：回答を必要なときだけ開けるようにして読みやすさを保つ */}
        <div className="mx-auto max-w-3xl space-y-3">
          {faqItems.map((item) => (
            <details
              key={item.question}
              className="group rounded-xl border border-gray-200 bg-white px-5 py-4 open:shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-800 marker:content-none">
                {item.question}
                <ChevronDown className="h-5 w-5 flex-shrink-0 text-gray-400 transition-transform duration-150 group-open:rotate-180" />
              </summary>
              <p className="mt-4 border-t border-gray-100 pt-4 text-sm leading-7 text-gray-600 md:text-base">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
