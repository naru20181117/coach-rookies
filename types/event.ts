export interface EventSpeaker {
  name: string
  title?: string
  avatar?: string
}

export interface EventSession {
  title: string
  speaker: EventSpeaker
  description?: string
  slides?: string
}

export interface PastEvent {
  id: string
  title: string
  date: string
  type: 'study' | 'ai-tools' | 'networking'
  venue: string
  attendees: number
  description: string
  sessions: EventSession[]
  learnings: string[]
  connections?: string[]
  outcomes?: string[]
  photos?: string[]
  eventUrl?: string
}