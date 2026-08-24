import { User } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function MembersSection() {
  const members = [
    {
      name: 'なる',
      role: 'OpenMi合同会社 代表 / プロコーチ / エンジニア',
      description:
        'ICFジャパン運営委員。「コーチングを民主化する」をミッションに活動中。',
      introLink: {
        label: 'コーチマッチングサービス「Brighty」運営。',
        href: 'https://www.brighty.site/?utm_source=coach-rookies&utm_medium=referral&utm_campaign=community-site&utm_content=organizer-profile',
      },
      color: 'bg-brand-orange',
      image: '/naru_imgJPG.JPG',
      link: 'https://www.brighty.site/naru',
    },
    {
      name: 'ゆうた',
      role: '合同会社 信じ家 代表 / CTI認定コーチ',
      description:
        '化学メーカーで15年勤務後、37歳で独立。個人・チーム・家族向けコーチングを提供。大切にしている言葉は「そのままで、ええよ」。',
      introLink: null,
      color: 'bg-brand-blue',
      image: '/yuta.png',
      link: 'https://shinjiya.com/',
    },
  ]

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="mb-12 space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-800 md:text-4xl">
            運営メンバー
          </h2>
          <p className="mx-auto max-w-[700px] text-gray-600">
            コミュニティを運営するメンバーをご紹介します
          </p>
        </div>

        <div className="mx-auto mb-12 grid max-w-3xl grid-cols-1 gap-8 md:grid-cols-2">
          {members.map((member, index) => (
            <div
              key={index}
              className="flex flex-col items-center space-y-5 rounded-xl border border-gray-100 bg-gray-50/70 p-7 text-center"
            >
              {member.link ? (
                <Link
                  href={member.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="h-24 w-24 cursor-pointer overflow-hidden rounded-full shadow-md transition-transform hover:scale-105">
                    {member.image ? (
                      <Image
                        src={member.image}
                        alt={member.name}
                        width={96}
                        height={96}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div
                        className={`w-full h-full ${member.color} flex items-center justify-center`}
                      >
                        <User className="h-12 w-12 text-white" />
                      </div>
                    )}
                  </div>
                </Link>
              ) : (
                <div className="w-24 h-24 rounded-full overflow-hidden shadow-lg">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      className={`w-full h-full ${member.color} flex items-center justify-center`}
                    >
                      <User className="h-12 w-12 text-white" />
                    </div>
                  )}
                </div>
              )}
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-gray-800">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-gray-600">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {member.introLink && (
                    <Link
                      href={member.introLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand-blue underline decoration-brand-blue/30 underline-offset-4 transition-colors duration-150 hover:text-brand-orange"
                    >
                      {/* 🧠 アフォーダンス：外部サービスへの導線をリンクとして明確に見せる */}
                      {member.introLink.label}
                    </Link>
                  )}
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto max-w-3xl rounded-xl bg-gradient-to-br from-brand-yellow/20 to-brand-green/20 p-8">
          <h3 className="mb-6 text-center text-2xl font-semibold text-gray-800">
            募集対象
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-brand-blue">
                こんな方を歓迎
              </h4>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2" />
                  <span>コーチング経験がおおむね3年目までのルーキーコーチ</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2" />
                  <span>スクール受講中・卒業後で、実践を増やしたい方</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2" />
                  <span>自分の興味や強みから新しい企画を生み出したい方</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2" />
                  <span>仲間とネットワークを広げ、力を合わせたい方</span>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-brand-green">
                参加条件
              </h4>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2" />
                  <span>前のめりでコーチとしての活動をしている人</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2" />
                  <span>苦労や失敗も率直に共有できる方</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-blue mt-2" />
                  <span>他の人の経験から学ぶ姿勢を大切にできる方</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
