import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Brain, MessageSquare, Coffee } from 'lucide-react'

export default function ActivitiesSection() {
  const activities = [
    {
      icon: Brain,
      title: 'ルーキーなコーチ勉強会',
      description:
        '毎回テーマを設け、参加者の実体験をもとに学び合うオフラインの勉強会です。',
      features: [
        '実体験をもとにした話題提供',
        '参加者同士の対話',
        '明日から試せる気づき',
      ],
    },
    {
      icon: MessageSquare,
      title: '苦労・失敗のシェア',
      description:
        '活動の中で直面した悩みや失敗を持ち寄り、同じ目線の仲間と一緒に考えます。',
      features: [
        '集客や活動上の悩み',
        '失敗から得た学び',
        '次に試したいことの整理',
      ],
    },
    {
      icon: Coffee,
      title: '勉強会後の飲み会',
      description:
        '勉強会の後は飲み会へ。リラックスした雰囲気だからこそ話せる本音を大切にしています。',
      features: ['気軽な相談', '本音での対話', '継続して支え合える仲間づくり'],
    },
  ]

  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="mb-12 space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-800 md:text-4xl">
            活動内容
          </h2>
          <p className="mx-auto max-w-[700px] text-gray-600">
            これから実績・集客・売上を伸ばしたいルーキーコーチ向けのオフラインイベントを、2ヶ月に1回、東京都内で開催。勉強会と飲み会を通して、苦労や失敗も含めて学び合います。
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">
          {activities.map((activity, index) => {
            const Icon = activity.icon
            return (
              <Card
                key={index}
                className="rounded-xl border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <CardHeader>
                  <div className="mb-2 flex items-center gap-3">
                    <div className="rounded-lg bg-brand-blue/10 p-2">
                      <Icon className="h-6 w-6 text-brand-blue" />
                    </div>
                    <CardTitle className="text-xl">{activity.title}</CardTitle>
                  </div>
                  <CardDescription className="leading-6">
                    {activity.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {activity.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <div className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-orange" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
