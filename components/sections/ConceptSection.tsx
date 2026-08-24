import Image from 'next/image'

export default function ConceptSection() {
  const goals = [
    {
      image: '/images/concept/share-struggles.webp',
      imageAlt: '3人のコーチが悩みや失敗を持ち寄って話すイラスト',
      title: '苦労を持ち寄る',
      description:
        'コーチとして活動する中で直面した悩みや、うまくいかなかった経験も安心して話せる',
    },
    {
      image: '/images/concept/learn-from-failure.webp',
      imageAlt: '失敗を振り返りながら一緒に積み木を組み直すイラスト',
      title: '失敗から学ぶ',
      description:
        '誰かの失敗を責めるのではなく、そこから得た気づきをみんなの学びに変える',
    },
    {
      image: '/images/concept/interests-connect-alpha.webp',
      imageAlt: '4人のコーチがそれぞれの興味を示し、共通点からつながるイラスト',
      title: '興味からつながる',
      description:
        '自分の興味や取り組みたいことを言葉にすると、仲間との共通点が見つかり、新しいコラボレーションが生まれる',
    },
  ]

  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-24">
      <div className="container relative px-4 md:px-6">
        {/* 🧠 チャンキング：理念と3つの行動を明確に分け、認知負荷を抑える */}
        <div className="mb-14 space-y-5 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-800 md:text-4xl">
            コンセプト
          </h2>
          <p className="text-2xl font-bold text-gray-800 md:text-3xl">
            「助け合い、徒党を組んで攻める」
          </p>
          <p className="mx-auto max-w-3xl text-base leading-8 text-gray-600 md:text-lg">
            苦労や失敗、興味や得意も率直に持ち寄ります。互いの力を掛け合わせ、一人ではできない企画や事業を仲間と動かしていくコミュニティです。
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {goals.map((goal) => (
            <div
              key={goal.title}
              className="flex h-full flex-col rounded-xl border border-gray-100 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              {/* 🧠 画像優位性効果：抽象的な価値を具体的な場面として先に理解できるようにする */}
              <div className="relative h-56 w-full overflow-hidden rounded-lg bg-white">
                <Image
                  src={goal.image}
                  alt={goal.imageAlt}
                  fill
                  sizes="(max-width: 767px) calc(100vw - 80px), 290px"
                  className="object-contain"
                />
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-800">
                {goal.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                {goal.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
