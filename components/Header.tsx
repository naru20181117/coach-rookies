import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { nextEvent } from '@/data/upcomingEvents'

export default function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-gray-200/80 bg-white/95 backdrop-blur-sm">
      <div className="container px-4 md:px-6">
        <div className="flex h-16 items-center justify-between md:h-[4.5rem]">
          <a
            href="#"
            className="flex items-center gap-2.5"
            aria-label="コーチルーキーズ ページ上部へ"
          >
            <Image
              src="/icon.png"
              alt=""
              width={40}
              height={40}
              priority
              className="h-9 w-9 object-contain md:h-10 md:w-10"
            />
            <span className="whitespace-nowrap text-base font-bold tracking-tight text-gray-800 sm:text-lg">
              コーチルーキーズ
            </span>
          </a>

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="メインナビゲーション"
          >
            <a
              href="#concept"
              className="text-sm font-medium text-gray-600 transition-colors duration-150 hover:text-brand-orange"
            >
              コンセプト
            </a>
            <a
              href="#activities"
              className="text-sm font-medium text-gray-600 transition-colors duration-150 hover:text-brand-orange"
            >
              活動内容
            </a>
            <a
              href="#members"
              className="text-sm font-medium text-gray-600 transition-colors duration-150 hover:text-brand-orange"
            >
              運営メンバー
            </a>
            <a
              href="#past-events"
              className="text-sm font-medium text-gray-600 transition-colors duration-150 hover:text-brand-orange"
            >
              過去のイベント
            </a>
          </nav>

          <Button
            asChild
            size="sm"
            className="rounded-lg bg-brand-orange px-4 font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-brand-orange/90 sm:px-5"
          >
            <Link
              href={nextEvent.eventUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="sm:hidden">参加申込</span>
              <span className="hidden sm:inline">
                {nextEvent.shortTitle}イベントに参加
              </span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
