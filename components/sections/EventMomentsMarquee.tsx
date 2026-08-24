'use client'

import Image from 'next/image'
import {
  OPEN_PAST_EVENT_MODAL_EVENT,
  type OpenPastEventModalDetail,
} from '@/lib/pastEventModal'

const eventMoments = [
  {
    src: '/event_1/event1_presentation.jpg',
    alt: '第1回イベントで参加者が発表を聞いている様子',
    eventId: 'event-001',
    label: '第1回',
    scene: '勉強会',
  },
  {
    src: '/event_1/event1_party.jpg',
    alt: '第1回イベントの懇親会で参加者が交流している様子',
    eventId: 'event-001',
    label: '第1回',
    scene: '懇親会',
  },
  {
    src: '/event_2/event2_session.jpg',
    alt: '第2回イベントの参加者集合写真',
    eventId: 'event-002',
    label: '第2回',
    scene: '仲間との出会い',
  },
  {
    src: '/event_2/event2_party.jpg',
    alt: '第2回イベントの懇親会で参加者が笑顔で交流する様子',
    eventId: 'event-002',
    label: '第2回',
    scene: '懇親会',
  },
  {
    src: '/event_3/event3_group.jpg',
    alt: '第3回イベントでテーブルを囲む参加者の集合写真',
    eventId: 'event-003',
    label: '第3回',
    scene: '集合写真',
  },
  {
    src: '/event_3/event3_session.jpg',
    alt: '第3回イベント後の懇親会で交流する参加者',
    eventId: 'event-003',
    label: '第3回',
    scene: '交流の時間',
  },
  {
    src: '/event_4/event4_party1.jpg',
    alt: '第4回イベントで参加者が笑顔で集まっている様子',
    eventId: 'event-004',
    label: '第4回',
    scene: 'イベント後',
  },
  {
    src: '/event_4/event4_party2.jpg',
    alt: '第4回イベントの懇親会で参加者が手を振る様子',
    eventId: 'event-004',
    label: '第4回',
    scene: '懇親会',
  },
  {
    src: '/event_5/event5_celebration.webp',
    alt: '第5回イベントで参加者がテーブルを囲んで祝う様子',
    eventId: 'event-005',
    label: '第5回',
    scene: 'つながる瞬間',
  },
  {
    src: '/event_5/event5_group.webp',
    alt: '第5回イベントの参加者集合写真',
    eventId: 'event-005',
    label: '第5回',
    scene: '集合写真',
  },
  {
    src: '/event_5/event5_party.webp',
    alt: '第5回イベント後の懇親会で参加者が交流する様子',
    eventId: 'event-005',
    label: '第5回',
    scene: '懇親会',
  },
]

function MomentCards({ duplicate = false }: { duplicate?: boolean }) {
  const openEvent = (eventId: string) => {
    window.dispatchEvent(
      new CustomEvent<OpenPastEventModalDetail>(OPEN_PAST_EVENT_MODAL_EVENT, {
        detail: { eventId },
      })
    )
  }

  return (
    <ul
      className="event-moments-group"
      aria-hidden={duplicate ? true : undefined}
    >
      {eventMoments.map((moment) => (
        <li key={`${duplicate ? 'duplicate-' : ''}${moment.src}`}>
          <button
            type="button"
            tabIndex={duplicate ? -1 : 0}
            onClick={() => openEvent(moment.eventId)}
            className="block rounded-xl text-left outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
            aria-label={
              duplicate
                ? undefined
                : `${moment.label} ${moment.scene}のイベント詳細を見る`
            }
          >
            <figure className="group relative h-[138px] w-[218px] cursor-pointer overflow-hidden rounded-xl bg-gray-100 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md sm:h-[164px] sm:w-[260px]">
              <Image
                src={moment.src}
                alt={duplicate ? '' : moment.alt}
                fill
                sizes="(max-width: 640px) 218px, 260px"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-3 pb-2.5 pt-8 text-white">
                <figcaption className="flex items-center gap-2 text-xs">
                  <span className="font-bold">{moment.label}</span>
                  <span className="h-1 w-1 rounded-full bg-brand-yellow" />
                  <span className="text-white/90">{moment.scene}</span>
                </figcaption>
              </div>
            </figure>
          </button>
        </li>
      ))}
    </ul>
  )
}

export default function EventMomentsMarquee() {
  return (
    <section
      className="overflow-hidden border-y border-gray-100 bg-white py-10 md:py-12"
      aria-labelledby="event-moments-title"
    >
      <div className="container mb-6 px-4 text-center md:px-6">
        <p className="text-xs font-bold tracking-[0.2em] text-brand-orange">
          EVENT MOMENTS
        </p>
        <h2
          id="event-moments-title"
          className="mt-2 text-xl font-bold text-gray-800 md:text-2xl"
        >
          こんな仲間と、こんな時間を。
        </h2>
        <p className="mt-2 text-sm leading-6 text-gray-500">
          学びも、悩みも、イベントの後の会話も。写真を押すと詳細を見られます。
        </p>
      </div>

      {/* 🧠 社会的証明・美的ユーザビリティ：実際の参加風景を連続して見せ、初参加の不安を和らげる */}
      <div className="event-moments-marquee">
        <div className="event-moments-track">
          <MomentCards />
          <MomentCards duplicate />
        </div>
      </div>
    </section>
  )
}
