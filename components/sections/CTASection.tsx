import { Button } from '@/components/ui/button'
import { ArrowRight, CalendarDays, Users } from 'lucide-react'
import Link from 'next/link'
import { nextEvent } from '@/data/upcomingEvents'

export default function CTASection() {
  return (
    <section className="bg-gradient-to-br from-brand-orange/10 to-brand-blue/10 py-16 md:py-24">
      <div className="container px-4 md:px-6">
        {/* 🧠 ピーク・エンドの法則：ページの最後にも次回日程と行動を明快に再提示 */}
        <div className="mx-auto max-w-3xl space-y-7 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-800 md:text-4xl">
            一人のアイデアを、みんなの事業へ
          </h2>
          <p className="text-lg leading-8 text-gray-600">
            興味や得意を持ち寄り、仲間と新しい企画を始めませんか？
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-600">
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-brand-orange" />
              {nextEvent.dateDisplay} {nextEvent.time}
            </span>
            <span className="inline-flex items-center gap-2">
              <Users className="h-4 w-4 text-brand-blue" />
              ルーキーコーチ歓迎
            </span>
          </div>
          <div className="flex justify-center">
            <Button
              asChild
              size="lg"
              className="rounded-xl bg-brand-orange px-7 font-bold text-white hover:bg-brand-orange/90"
            >
              <Link
                href={nextEvent.eventUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {nextEvent.shortTitle}イベントに参加する
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
