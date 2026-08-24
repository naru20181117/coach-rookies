import { Button } from '@/components/ui/button'
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react'
import Link from 'next/link'
import { nextEvent, communityStats } from '@/data/upcomingEvents'
import EventCountdown from '@/components/EventCountdown'

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-50/70 via-white to-blue-50/50 pb-20 pt-24 md:pb-24 md:pt-28">
      <div className="container relative px-4 md:px-6">
        {/* 🧠 視覚的階層：最初に次回までの時間を示し、詳細と申込を1つのまとまりにする */}
        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-orange-100 bg-white/95 p-5 shadow-[0_14px_40px_rgba(31,41,55,0.08)] sm:p-7 md:p-9">
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="rounded-full bg-brand-orange/10 px-4 py-1.5 text-sm font-bold text-brand-orange">
              {nextEvent.shortTitle}イベント
            </span>
            <p className="text-lg font-bold text-gray-700 md:text-xl">
              次回イベントまで
            </p>
          </div>

          <EventCountdown startAt={nextEvent.startAt} />

          <div className="mt-3 grid gap-5 border-t border-gray-100 pt-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="text-xl font-bold leading-snug text-gray-800 md:text-2xl">
                {nextEvent.title}
              </h2>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-600">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-brand-orange" />
                  {nextEvent.dateDisplay} {nextEvent.time}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-brand-green" />
                  {nextEvent.venue}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-gray-500">
                {nextEvent.price}
              </p>
            </div>
            <Button
              asChild
              className="h-12 w-full rounded-xl bg-brand-orange px-6 font-bold text-white shadow-md transition-colors duration-150 hover:bg-brand-orange/90 md:w-auto"
            >
              <Link
                href={nextEvent.eventUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                参加を申し込む <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-3xl text-center md:mt-20">
          <h1 className="text-4xl font-bold tracking-tight text-gray-800 sm:text-5xl md:text-6xl">
            コーチルーキーズ
          </h1>
          <p className="mt-5 text-xl font-semibold text-gray-700 md:text-2xl">
            仲間とつながり、新しい挑戦を形にする
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-600">
            苦労や失敗だけでなく、一人ひとりの興味や強みも持ち寄る。一人では生まれない企画や事業を、仲間と一緒に形にしていくコミュニティです。
          </p>
          {/* 🧠 フレーミング効果：個人の不足ではなく、力を掛け合わせて生まれる可能性を示す */}
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-500">
            コーチングの基礎を学び、活動を始めたルーキーコーチが、ネットワークを広げ、力を合わせて新しい企画や事業を形にするための場です。
          </p>

          <div className="mt-8 flex justify-center gap-10 sm:gap-16">
            <div className="text-center">
              <p className="text-2xl font-bold text-brand-blue">
                {communityStats.participantCount}
              </p>
              {/* 🧠 社会的証明: コミュニティ規模を誤解のない延べ人数で伝える */}
              <p className="mt-1 text-sm text-gray-500">延べ参加者</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-brand-orange">
                {communityStats.eventsHeld}回
              </p>
              <p className="mt-1 text-sm text-gray-500">開催済み</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
