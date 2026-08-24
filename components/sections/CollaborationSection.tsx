import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Lightbulb, Target, Rocket } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface Collaboration {
  id: string
  title: string
  description: string
  participants: string[]
  outcome: string
  icon: React.ReactNode
  image?: string
  href?: string
}

const mainCollaborations: Collaboration[] = [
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
    image: '/collaboration/brighty_katsukochi.webp',
    href: 'https://www.brighty.site/coaching/students?utm_source=coach-rookies&utm_medium=referral&utm_campaign=community-site&utm_content=katsukochi-collaboration',
  },
  {
    id: 'tsg-coaching',
    title: 'TOKYO STARTUP GATEWAY × コーチルーキーズ',
    description:
      'コーチルーキーズで繋がったコーチ仲間がTOKYO STARTUP GATEWAY 2026で体験コーチングを共同実施。起業・スタートアップ志望の若者にコーチングの価値を届けました。',
    participants: ['コーチルーキーズメンバー', 'Brighty', '起業志望者40名'],
    outcome: '4時間で40名に体験セッション実施、37名が新規登録（CVR 18.5%）',
    icon: <Rocket className="h-8 w-8 text-brand-yellow" />,
    image: '/collaboration/tsg_coaching.webp',
  },
]

export default function CollaborationSection() {
  return (
    <section id="collaborations" className="bg-gray-50 py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-800 md:text-4xl">
            生まれたコラボレーション
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            コーチルーキーズから生まれた、新しい価値創造の事例をご紹介します
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {mainCollaborations.map((collab) => (
            <Card
              key={collab.id}
              className={`relative overflow-hidden rounded-xl border-gray-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md ${collab.href ? 'cursor-pointer' : ''}`}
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
                  <p className="text-sm font-semibold text-gray-700">
                    {collab.outcome}
                  </p>
                </div>
              </CardContent>
              {collab.href && (
                <Link
                  href={collab.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${collab.title}の詳細を見る`}
                  className="absolute inset-0 z-10 rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/40"
                >
                  {/* 🧠 フィッツの法則：カード全体をクリック対象にして操作しやすくする */}
                  <span className="sr-only">{collab.title}の詳細を見る</span>
                </Link>
              )}
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-lg text-gray-600">
            次のコラボレーションの主役は、あなたかもしれません
          </p>
        </div>
      </div>
    </section>
  )
}
