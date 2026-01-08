import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Users, Lightbulb, Target, Sparkles } from 'lucide-react'
import Image from 'next/image'

interface Collaboration {
  id: string
  title: string
  description: string
  participants: string[]
  outcome: string
  icon: React.ReactNode
  image?: string
}

const collaborations: Collaboration[] = [
  {
    id: 'music-coaching',
    title: '音楽部活 × コーチング',
    description:
      '音楽経験者のコーチが集まり、学校の音楽部活動に対するコーチング手法を開発。部活動の指導方法に新たな視点をもたらしました。',
    participants: ['音楽経験者コーチ', '部活動指導者', '教育関係者'],
    outcome: '5つの学校で実証実験を開始し、生徒の主体性向上に貢献',
    icon: <Lightbulb className="h-8 w-8 text-brand-orange" />,
  },
  {
    id: 'student-matching',
    title: 'カツコチ × Brighty',
    description:
      '学生の「自分さがし」を支援する無償コーチング団体「カツコチ」と、コーチングを民主化するプラットフォーム「Brighty」がコラボ。プロコーチによる月1回の1on1セッションを通じて、大学生・院生が真にワクワクする仕事を見つけるサポートを実現。',
    participants: ['カツコチ運営', 'Brighty開発チーム', 'プロコーチ20名'],
    outcome: '累計100名以上の学生に1000時間超のコーチングを無償提供',
    icon: <Target className="h-8 w-8 text-brand-blue" />,
    image: '/Brightyカツコチコラボ.webp',
  },
  {
    id: 'peer-coaching',
    title: '相互コーチングネットワーク',
    description:
      'イベント参加者同士でペアを組み、定期的な相互コーチングを実施。お互いの成長を支え合う関係性が生まれています。',
    participants: ['新米コーチ同士', '経験者コーチ'],
    outcome: '20組以上のペアが継続的に活動中',
    icon: <Users className="h-8 w-8 text-brand-green" />,
  },
]

export default function CollaborationSection() {
  return (
    <section
      id="collaborations"
      className="py-16 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Sparkles className="h-12 w-12 text-brand-orange" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
            生まれたコラボレーション
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            コーチルーキーズから生まれた、新しい価値創造の事例をご紹介します
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {collaborations.map((collab) => (
            <Card
              key={collab.id}
              className="overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              {collab.image && (
                <div className="relative h-32 w-full bg-gray-50">
                  <Image
                    src={collab.image}
                    alt={collab.title}
                    fill
                    className="object-contain"
                  />
                </div>
              )}
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4 mb-2">
                  {collab.icon}
                  <CardTitle className="text-xl">{collab.title}</CardTitle>
                </div>
                <CardDescription className="text-base">
                  {collab.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm text-gray-700 mb-2">
                    参加者
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {collab.participants.map((participant, index) => (
                      <span
                        key={index}
                        className="inline-block px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-700"
                      >
                        {participant}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-3 border-t">
                  <h4 className="font-semibold text-sm text-gray-700 mb-1">
                    成果
                  </h4>
                  <p className="text-sm text-brand-blue font-medium">
                    {collab.outcome}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-gray-600">
            次のコラボレーションの主役は、あなたかもしれません
          </p>
        </div>
      </div>
    </section>
  )
}
