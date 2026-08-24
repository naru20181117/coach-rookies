'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import {
  Calendar,
  Users,
  MapPin,
  ChevronRight,
  Sparkles,
  BookOpen,
  Users2,
  ExternalLink,
  Camera,
  ChevronLeft,
  X,
  ZoomIn,
} from 'lucide-react'
import { pastEvents } from '@/data/pastEvents'
import { PastEvent } from '@/types/event'
import {
  OPEN_PAST_EVENT_MODAL_EVENT,
  type OpenPastEventModalDetail,
} from '@/lib/pastEventModal'

const eventTypeIcons = {
  study: BookOpen,
  'ai-tools': Sparkles,
  networking: Users2,
}

const eventTypeLabels = {
  study: '勉強会',
  'ai-tools': 'AIツール勉強会',
  networking: '交流会',
}

const PAST_EVENT_QUERY_PARAM = 'event'

const getPastEventNumber = (event: PastEvent) =>
  String(Number(event.id.replace('event-', '')))

const updatePastEventUrl = (
  eventId: string | null,
  mode: 'push' | 'replace'
) => {
  const url = new URL(window.location.href)

  if (eventId) {
    const event = pastEvents.find((pastEvent) => pastEvent.id === eventId)

    if (event) {
      url.searchParams.set(PAST_EVENT_QUERY_PARAM, getPastEventNumber(event))
    }
  } else {
    url.searchParams.delete(PAST_EVENT_QUERY_PARAM)
  }

  const nextUrl = `${url.pathname}${url.search}${url.hash}`

  if (mode === 'push') {
    window.history.pushState({}, '', nextUrl)
  } else {
    window.history.replaceState({}, '', nextUrl)
  }
}

interface EventCardProps {
  event: PastEvent
  index: number
  onSelect: (event: PastEvent) => void
}

const EventCard = ({ event, index, onSelect }: EventCardProps) => {
  const Icon = eventTypeIcons[event.type]

  // Define styles inline to avoid Tailwind purging
  const getEventTypeStyles = (type: string) => {
    switch (type) {
      case 'study':
        return 'bg-brand-blue text-white'
      case 'ai-tools':
        return 'bg-brand-yellow text-gray-800'
      case 'networking':
        return 'bg-brand-green text-white'
      default:
        return 'bg-gray-500 text-white'
    }
  }

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group relative w-full cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4"
      onClick={() => onSelect(event)}
      aria-label={`${event.title}の詳細を表示`}
    >
      {/* Gradient border effect */}
      <div className="relative overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-shadow duration-300 group-hover:shadow-lg">
        {/* Event photo thumbnail */}
        {event.photos && event.photos.length > 0 && (
          <div className="relative h-40 w-full">
            <Image
              src={event.photos[0]}
              alt={event.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            {event.photos.length > 1 && (
              <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                <Camera className="w-3 h-3" />
                {event.photos.length}
              </div>
            )}
          </div>
        )}

        {/* Color accent bar */}
        <div
          className={`h-1 w-full bg-gradient-to-r ${
            event.type === 'study'
              ? 'from-brand-blue to-brand-blue-light'
              : event.type === 'ai-tools'
                ? 'from-brand-yellow to-brand-yellow-light'
                : 'from-brand-green to-brand-green-light'
          }`}
        ></div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium shadow-md ${getEventTypeStyles(event.type)}`}
            >
              <Icon className="w-4 h-4" />
              {eventTypeLabels[event.type]}
            </div>
            <div className="text-gray-500 text-sm font-medium">
              {new Date(event.date).toLocaleDateString('ja-JP', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </div>
          </div>

          <h3 className="text-xl font-bold mb-3 text-gray-800 group-hover:text-brand-orange transition-colors leading-tight">
            {event.title}
          </h3>

          <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
            {event.description}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4 text-brand-blue" />
                <span className="font-medium">{event.attendees}名参加</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-brand-green" />
                <span className="font-medium truncate">{event.venue}</span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-brand-orange group-hover:translate-x-1 transition-all" />
          </div>
        </div>
      </div>
    </motion.button>
  )
}

export const PastEventsSection = () => {
  const [selectedEvent, setSelectedEvent] = useState<PastEvent | null>(null)
  const sortedEvents = [...pastEvents].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  const openEvent = useCallback((event: PastEvent) => {
    setSelectedEvent(event)
    updatePastEventUrl(event.id, 'push')
  }, [])

  const closeEvent = useCallback(() => {
    setSelectedEvent(null)
    updatePastEventUrl(null, 'replace')
  }, [])

  useEffect(() => {
    // 🧠 一貫性：URLとモーダル状態を同期し、共有・戻る・進むでも同じイベントを表示する
    const syncEventFromUrl = () => {
      const eventId = new URL(window.location.href).searchParams.get(
        PAST_EVENT_QUERY_PARAM
      )
      const matchingEvent = pastEvents.find(
        (pastEvent) => getPastEventNumber(pastEvent) === eventId
      )

      setSelectedEvent(matchingEvent ?? null)
    }

    const handleOpenEvent = (event: Event) => {
      const { eventId } = (event as CustomEvent<OpenPastEventModalDetail>)
        .detail
      const matchingEvent = pastEvents.find(
        (pastEvent) => pastEvent.id === eventId
      )

      if (matchingEvent) {
        openEvent(matchingEvent)
      }
    }

    syncEventFromUrl()
    window.addEventListener('popstate', syncEventFromUrl)
    window.addEventListener(
      OPEN_PAST_EVENT_MODAL_EVENT,
      handleOpenEvent as EventListener
    )

    return () => {
      window.removeEventListener('popstate', syncEventFromUrl)
      window.removeEventListener(
        OPEN_PAST_EVENT_MODAL_EVENT,
        handleOpenEvent as EventListener
      )
    }
  }, [openEvent])

  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-800 md:text-4xl">
            過去のイベント
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-600">
            これまでに開催されたイベントの記録です。どんな学びや繋がり、新しい挑戦が生まれたのかをご覧ください。
          </p>
        </div>

        {sortedEvents.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">イベント情報を読み込んでいます...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {sortedEvents.map((event, index) => (
              <EventCard
                key={event.id}
                event={event}
                index={index}
                onSelect={openEvent}
              />
            ))}
          </div>
        )}
      </div>

      {selectedEvent && (
        <EventDetailModal event={selectedEvent} onClose={closeEvent} />
      )}
    </section>
  )
}

interface EventDetailModalProps {
  event: PastEvent
  onClose: () => void
}

const EventDetailModal = ({ event, onClose }: EventDetailModalProps) => {
  const Icon = eventTypeIcons[event.type]
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(
    null
  )
  const photos = event.photos ?? []

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    if (selectedPhotoIndex !== null) return

    const handleEscape = (keyboardEvent: KeyboardEvent) => {
      if (keyboardEvent.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose, selectedPhotoIndex])

  useEffect(() => {
    if (selectedPhotoIndex === null) return

    const handleKeyDown = (keyboardEvent: KeyboardEvent) => {
      if (keyboardEvent.key === 'Escape') {
        setSelectedPhotoIndex(null)
      }

      if (keyboardEvent.key === 'ArrowLeft') {
        setSelectedPhotoIndex(
          (currentIndex) =>
            ((currentIndex ?? 0) - 1 + photos.length) % photos.length
        )
      }

      if (keyboardEvent.key === 'ArrowRight') {
        setSelectedPhotoIndex(
          (currentIndex) => ((currentIndex ?? 0) + 1) % photos.length
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [photos.length, selectedPhotoIndex])

  // Define styles inline to avoid Tailwind purging
  const getEventTypeStyles = (type: string) => {
    switch (type) {
      case 'study':
        return 'bg-brand-blue text-white'
      case 'ai-tools':
        return 'bg-brand-yellow text-gray-800'
      case 'networking':
        return 'bg-brand-green text-white'
      default:
        return 'bg-gray-500 text-white'
    }
  }

  return (
    <>
      <div
        className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`past-event-modal-title-${event.id}`}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl bg-white"
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
        >
          <div className="p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <div
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm mb-4 ${getEventTypeStyles(event.type)}`}
                >
                  <Icon className="w-4 h-4" />
                  {eventTypeLabels[event.type]}
                </div>
                <h2
                  id={`past-event-modal-title-${event.id}`}
                  className="text-2xl md:text-3xl font-bold text-gray-800 mb-2"
                >
                  {event.title}
                </h2>
                <div className="flex items-center gap-4 text-gray-600">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(event.date).toLocaleDateString('ja-JP', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {event.attendees}名参加
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {event.venue}
                  </div>
                </div>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
                aria-label="イベント詳細を閉じる"
              >
                ×
              </button>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold mb-2">イベント概要</h3>
                <p className="text-gray-600">{event.description}</p>
                {event.eventUrl && (
                  <div className="mt-5">
                    <a
                      href={event.eventUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand-orange px-5 py-3 text-sm font-bold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-brand-orange/90 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-orange/30"
                    >
                      {/* 🧠 ビジュアル・アンカー／フィッツの法則：リンクを十分な大きさのボタンとして明示 */}
                      <ExternalLink className="w-4 h-4" />
                      イベントページを見る
                    </a>
                  </div>
                )}
              </div>

              {event.sessions.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">セッション内容</h3>
                  <div className="space-y-4">
                    {event.sessions.map((session, index) => (
                      <div
                        key={index}
                        className="border-l-4 border-orange-400 pl-4"
                      >
                        <h4 className="font-semibold text-gray-800">
                          {session.title}
                        </h4>
                        <p className="text-sm text-gray-600 mb-1">
                          スピーカー: {session.speaker.name}
                          {session.speaker.title &&
                            ` (${session.speaker.title})`}
                        </p>
                        {session.description && (
                          <p className="text-gray-600 text-sm">
                            {session.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {event.learnings.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">主な学び</h3>
                  <ul className="space-y-2">
                    {event.learnings.map((learning, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-gray-600"
                      >
                        <span className="text-orange-500 mt-1">•</span>
                        {learning}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {event.connections && event.connections.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">生まれた繋がり</h3>
                  <ul className="space-y-2">
                    {event.connections.map((connection, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-gray-600"
                      >
                        <span className="text-green-500 mt-1">•</span>
                        {connection}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {event.outcomes && event.outcomes.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">イベントの成果</h3>
                  <ul className="space-y-2">
                    {event.outcomes.map((outcome, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-gray-600"
                      >
                        <span className="text-blue-500 mt-1">•</span>
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {photos.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Camera className="w-5 h-5 text-brand-orange" />
                    イベントの様子
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {photos.map((photo, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setSelectedPhotoIndex(index)}
                        className="group/photo relative aspect-[4/3] overflow-hidden rounded-lg shadow-md outline-none transition-shadow hover:shadow-xl focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
                        aria-label={`${event.title}の写真${index + 1}を拡大表示`}
                      >
                        <Image
                          src={photo}
                          alt={`${event.title} の様子 ${index + 1}`}
                          fill
                          className="object-cover transition-transform duration-300 group-hover/photo:scale-105"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/0 text-white transition-colors group-hover/photo:bg-black/25 group-focus-visible/photo:bg-black/25">
                          <ZoomIn className="h-7 w-7 scale-75 opacity-0 transition-all group-hover/photo:scale-100 group-hover/photo:opacity-100 group-focus-visible/photo:scale-100 group-focus-visible/photo:opacity-100" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {selectedPhotoIndex !== null && photos[selectedPhotoIndex] && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-3 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${event.title}の写真拡大表示`}
          onClick={() => setSelectedPhotoIndex(null)}
        >
          <div
            className="relative flex h-full w-full max-w-6xl items-center justify-center"
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
          >
            {/* 🧠 段階的開示：詳細を求めたときだけ写真を大きく見せ、通常時の情報量を抑える */}
            <div className="relative h-[78vh] w-full">
              <Image
                src={photos[selectedPhotoIndex]}
                alt={`${event.title} の拡大写真 ${selectedPhotoIndex + 1}`}
                fill
                priority
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() => setSelectedPhotoIndex(null)}
              className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label="拡大写真を閉じる"
            >
              <X className="h-6 w-6" />
            </button>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedPhotoIndex(
                      (selectedPhotoIndex - 1 + photos.length) % photos.length
                    )
                  }
                  className="absolute left-0 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  aria-label="前の写真を表示"
                >
                  <ChevronLeft className="h-7 w-7" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedPhotoIndex(
                      (selectedPhotoIndex + 1) % photos.length
                    )
                  }
                  className="absolute right-0 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  aria-label="次の写真を表示"
                >
                  <ChevronRight className="h-7 w-7" />
                </button>
              </>
            )}

            <p className="absolute bottom-0 rounded-full bg-black/45 px-3 py-1.5 text-sm text-white/90 backdrop-blur-sm">
              {selectedPhotoIndex + 1} / {photos.length}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
