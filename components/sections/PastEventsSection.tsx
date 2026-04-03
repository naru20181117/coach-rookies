'use client'

import { useState } from 'react'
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
} from 'lucide-react'
import { pastEvents } from '@/data/pastEvents'
import { PastEvent } from '@/types/event'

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
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group relative cursor-pointer"
      onClick={() => onSelect(event)}
    >
      {/* Gradient border effect */}
      <div className="absolute -inset-1 bg-section-gradient-orange rounded-xl blur opacity-20 group-hover:opacity-40 transition-opacity"></div>

      <div className="relative bg-white/90 backdrop-blur rounded-lg shadow-lg hover:shadow-2xl transition-all group-hover:scale-105 overflow-hidden">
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
    </motion.div>
  )
}

export const PastEventsSection = () => {
  const [selectedEvent, setSelectedEvent] = useState<PastEvent | null>(null)
  const sortedEvents = [...pastEvents].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <section
      id="past-events"
      className="py-20 relative overflow-hidden bg-white"
    >
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/5 via-white to-brand-blue/5"></div>

      {/* Floating elements */}
      <div className="absolute top-20 left-20 w-24 h-24 bg-brand-green/20 rounded-full blur-xl animate-pulse-slow"></div>
      <div
        className="absolute bottom-20 right-20 w-32 h-32 bg-brand-yellow/20 rounded-full blur-xl animate-pulse-slow"
        style={{ animationDelay: '2s' }}
      ></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-brand-orange via-brand-green to-brand-blue bg-clip-text text-transparent">
            過去のイベント
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            これまでに開催されたイベントの記録です。
            <br />
            どんな学びがあり、どんな繋がりが生まれたのか、そしてどんな新しい挑戦が生まれているのか、ぜひご覧ください。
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
                onSelect={setSelectedEvent}
              />
            ))}
          </div>
        )}

        {selectedEvent && (
          <EventDetailModal
            event={selectedEvent}
            onClose={() => setSelectedEvent(null)}
          />
        )}
      </div>
    </section>
  )
}

interface EventDetailModalProps {
  event: PastEvent
  onClose: () => void
}

const EventDetailModal = ({ event, onClose }: EventDetailModalProps) => {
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
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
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
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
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
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
            >
              ×
            </button>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold mb-2">イベント概要</h3>
              <p className="text-gray-600">{event.description}</p>
              {event.eventUrl && (
                <div className="mt-3">
                  <a
                    href={event.eventUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 font-medium"
                  >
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
                        {session.speaker.title && ` (${session.speaker.title})`}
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

            {event.photos && event.photos.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Camera className="w-5 h-5 text-brand-orange" />
                  イベントの様子
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {event.photos.map((photo, index) => (
                    <div
                      key={index}
                      className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                    >
                      <Image
                        src={photo}
                        alt={`${event.title} の様子 ${index + 1}`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
