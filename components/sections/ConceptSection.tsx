import { Users, Network, TrendingUp } from 'lucide-react'

export default function ConceptSection() {
  const goals = [
    {
      icon: Users,
      gradient: 'bg-section-gradient-orange',
      title: '情報交換',
      description:
        'AIツールやコーチング手法の最新情報を共有し、みんなで学び合う',
    },
    {
      icon: Network,
      gradient: 'bg-section-gradient-blue',
      title: 'ネットワーク',
      description: '同世代のコーチとのつながりを構築し、支え合える仲間を作る',
    },
    {
      icon: TrendingUp,
      gradient: 'bg-section-gradient-green',
      title: 'スキル向上',
      description: '実践的なフィードバックで成長を加速し、一緒にレベルアップ',
    },
  ]

  return (
    <section className="py-20 md:py-24 relative overflow-hidden">
      {/* Background with subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-brand-blue-light/5"></div>

      {/* Floating elements */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-brand-yellow/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 left-10 w-40 h-40 bg-brand-green/10 rounded-full blur-xl"></div>

      <div className="container px-4 md:px-6 relative z-10">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-brand-orange to-brand-blue bg-clip-text text-transparent">
            コンセプト
          </h2>
          <p className="text-2xl md:text-3xl text-gray-800 font-bold">
            「助け合い、徒党を組んで攻める」
          </p>
          <p className="mx-auto max-w-[900px] text-lg text-gray-600 leading-relaxed">
            AI時代に危機感を持つ新米・ルーキーコーチが集まり、
            <br />
            お互いの経験や知識を共有しながら、共に成長していくコミュニティです。
            <br />
            <strong className="text-brand-orange">
              4つの色が交わるように、多様性の中で一体となって進んでいきます。
            </strong>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {goals.map((goal, index) => {
            const Icon = goal.icon
            return (
              <div key={index} className="group relative overflow-hidden">
                {/* Gradient border effect */}
                <div
                  className={`absolute -inset-1 ${goal.gradient} rounded-2xl blur opacity-25 group-hover:opacity-50 transition-opacity`}
                ></div>

                <div className="relative flex flex-col items-center text-center space-y-6 p-8 rounded-xl bg-white/90 backdrop-blur shadow-lg hover:shadow-xl transition-all group-hover:scale-105">
                  <div className="relative">
                    <div
                      className={`absolute inset-0 ${goal.gradient} rounded-full blur-md opacity-30`}
                    ></div>
                    <div className="relative p-4 rounded-full bg-white shadow-lg">
                      <Icon className="h-8 w-8 text-gray-700" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">
                    {goal.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {goal.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
