import { Button } from '@/components/ui/button'
import { Calendar, MapPin } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { nextEvent, futureEvent, communityStats } from '@/data/upcomingEvents'

export default function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-24 pb-8 bg-gradient-to-br from-orange-50/40 via-blue-50/30 to-green-50/40">
      {/* Soft gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/8 via-brand-blue/6 to-brand-green/8"></div>

      {/* Floating collaboration elements - soft and welcoming */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 left-10 w-20 h-20 bg-brand-orange/12 rounded-full blur-2xl animate-pulse-slow"></div>
        <div
          className="absolute top-48 right-16 w-16 h-16 bg-brand-blue/12 rounded-full blur-2xl animate-pulse-slow"
          style={{ animationDelay: '1s' }}
        ></div>
        <div
          className="absolute bottom-32 left-20 w-24 h-24 bg-brand-green/12 rounded-full blur-2xl animate-pulse-slow"
          style={{ animationDelay: '2s' }}
        ></div>
        <div
          className="absolute bottom-20 right-10 w-18 h-18 bg-brand-yellow/12 rounded-full blur-2xl animate-pulse-slow"
          style={{ animationDelay: '3s' }}
        ></div>
      </div>

      <div className="container px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center space-y-8 text-center">
          {/* Soft, warm logo presentation */}
          <div className="relative">
            <div className="absolute -inset-2 bg-gradient-to-r from-brand-orange/30 via-brand-blue/25 to-brand-green/30 rounded-full blur-md animate-pulse-slow"></div>
            <div className="relative w-32 h-32 md:w-40 md:h-40 bg-white/95 rounded-full p-3 shadow-2xl border border-white/50 backdrop-blur-sm">
              <Image
                src="/コーチルーキーズロゴ文言.webp"
                alt="コーチルーキーズ ロゴ"
                fill
                priority
                className="object-contain p-2"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl bg-gradient-to-r from-gray-700 via-gray-800 to-gray-700 bg-clip-text text-transparent">
              コーチルーキーズ
            </h1>
            <p className="mx-auto max-w-[700px] text-lg sm:text-xl md:text-2xl font-medium text-gray-600/90">
              AI時代を勝ち抜く新米コーチの徒党
            </p>
            <p className="mx-auto max-w-[600px] text-base text-gray-600/80 leading-relaxed">
              新米コーチがワクワクしながら集まり、お互いに学び合い、共に成長するコミュニティです。
            </p>
          </div>

          {/* Clean stats without icons */}
          <div className="flex flex-wrap justify-center gap-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-brand-blue mb-1">
                {communityStats.memberCount}
              </div>
              <div className="text-sm text-gray-600">メンバー</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-brand-orange mb-1">
                {communityStats.eventsHeld}回
              </div>
              <div className="text-sm text-gray-600">開催済み</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-brand-green mb-1">
                {communityStats.nextEventDate}
              </div>
              <div className="text-sm text-gray-600">次回開催</div>
            </div>
          </div>

          {/* Next event info - updated with real event details */}
          <div className="relative max-w-lg w-full">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-orange/20 to-brand-blue/20 rounded-xl blur-sm"></div>
            <div className="relative bg-white/95 backdrop-blur-md rounded-xl shadow-xl border border-orange-100/50 p-6 space-y-4">
              <h2 className="text-xl font-bold text-gray-700 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-brand-orange/80" />
                次回イベント情報
              </h2>
              <div className="space-y-2">
                <h3 className="font-bold text-gray-800">
                  {nextEvent.title}
                </h3>
                <p className="text-sm text-brand-orange font-medium">
                  {nextEvent.theme}
                </p>
                <div className="flex flex-col gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-brand-blue/70 rounded-full"></div>
                    <span className="font-medium text-gray-700">
                      {nextEvent.dateDisplay} {nextEvent.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-brand-green/70" />
                    <span className="font-medium text-gray-700">{nextEvent.venue}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span>{nextEvent.price}</span>
                  </div>
                </div>
              </div>

              {/* 次々回イベント予告 */}
              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs bg-brand-blue/10 text-brand-blue px-2 py-0.5 rounded-full font-medium">次々回予告</span>
                  <a
                    href={futureEvent.eventUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-brand-orange hover:text-brand-orange/80 font-medium"
                  >
                    詳細を見る →
                  </a>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-gray-700 text-sm">
                    {futureEvent.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 bg-brand-green/70 rounded-full"></div>
                    <span className="font-medium text-gray-600">
                      {futureEvent.dateDisplay} {futureEvent.time}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={nextEvent.eventUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <Button
                size="default"
                className="relative overflow-hidden bg-gradient-to-r from-brand-orange to-brand-orange/90 hover:from-brand-orange/90 hover:to-brand-orange text-white px-6 py-3 shadow-lg hover:shadow-xl transition-all rounded-xl font-medium hover:scale-105"
              >
                {nextEvent.shortTitle}イベントに参加する
              </Button>
            </Link>
            <Link href="#past-events" className="group">
              <Button
                size="default"
                variant="outline"
                className="border-2 border-brand-blue/40 text-brand-blue hover:bg-brand-blue/10 hover:border-brand-blue/60 px-6 py-3 shadow-md hover:shadow-lg transition-all rounded-xl font-medium hover:scale-105 bg-white/80 backdrop-blur-sm"
              >
                過去のイベントを見る
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
