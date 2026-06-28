import { Button } from '@/components/ui/button'
import { ArrowRight, Users } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { nextEvent } from '@/data/upcomingEvents'

export default function CTASection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-brand-orange/10 to-brand-blue/10">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-8 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="relative w-36 h-36">
              <Image
                src="/コーチルーキーズロゴ文言.webp"
                alt="コーチルーキーズ ロゴ"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            一緒にAI時代を勝ち抜きましょう
          </h2>
          <p className="text-lg text-gray-600">
            新米コーチのためのコミュニティ
            <br />
            一人で悩むのではなく、仲間と一緒に成長しませんか？
          </p>

          <div className="flex justify-center">
            <Link
              href={nextEvent.eventUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="bg-brand-orange hover:bg-brand-orange/90 text-white"
              >
                {nextEvent.shortTitle}イベントに参加する
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>

          <div className="flex justify-center mt-12">
            <div className="flex items-center gap-3 text-left">
              <Users className="h-8 w-8 text-brand-yellow flex-shrink-0" />
              <div>
                <p className="font-semibold">Notionで共有</p>
                <p className="text-sm text-gray-600">ナレッジや資料の蓄積</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
