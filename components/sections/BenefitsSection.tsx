import { Handshake, MessageCircle, TrendingUp, Users } from 'lucide-react'

export default function BenefitsSection() {
  const supportingBenefits = [
    {
      icon: TrendingUp,
      title: '強みを掛け合わせられる',
      description:
        '自分の得意と仲間の得意を組み合わせ、一人では形にできなかったアイデアを動かせる',
    },
    {
      icon: Handshake,
      title: '一緒に形にできる',
      description:
        '相談して終わるのではなく、企画やコラボレーションを仲間と一緒に形にしていける',
    },
    {
      icon: MessageCircle,
      title: '本音で支え合える',
      description:
        '前向きな挑戦だけでなく、苦労や失敗も率直に共有し、次の一歩を応援し合える',
    },
  ]

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="mb-12 space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-800 md:text-4xl">
            参加メリット
          </h2>
          <p className="mx-auto max-w-[700px] text-gray-600">
            最大のメリットは、今まさに活動している仲間と出会い、個人ではできない挑戦を一緒に動かせることです。
          </p>
        </div>

        <div className="mx-auto max-w-5xl">
          {/* 🧠 視覚的階層：最大のメリットを独立して強調し、補足価値と明確に区別 */}
          <div className="grid gap-6 rounded-2xl border border-orange-200 bg-orange-50 p-7 md:grid-cols-[auto_1fr] md:items-center md:p-10">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-orange text-white shadow-sm">
              <Users className="h-8 w-8" />
            </div>
            <div>
              <p className="mb-2 text-sm font-bold text-brand-orange">
                コーチルーキーズ最大のメリット
              </p>
              <h3 className="text-2xl font-bold leading-snug text-gray-800 md:text-3xl">
                活動中のコーチと、新しい挑戦を形にできる
              </h3>
              <p className="mt-4 max-w-3xl text-base leading-8 text-gray-600 md:text-lg">
                それぞれの得意やネットワークを持つ参加者と直接出会えます。同じ場でアイデアを語り、力を掛け合わせ、企画や事業を形にしていけるコミュニティです。
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {supportingBenefits.map((benefit) => {
              const Icon = benefit.icon
              return (
                <div key={benefit.title} className="rounded-xl bg-gray-50 p-6">
                  <Icon className="h-6 w-6 text-brand-blue" />
                  <h3 className="mt-4 text-lg font-semibold text-gray-800">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-gray-600">
                    {benefit.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
