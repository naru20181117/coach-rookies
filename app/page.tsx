import Header from '@/components/Header'
import HeroSection from '@/components/sections/HeroSection'
import EventMomentsMarquee from '@/components/sections/EventMomentsMarquee'
import ConceptSection from '@/components/sections/ConceptSection'
import ActivitiesSection from '@/components/sections/ActivitiesSection'
import BenefitsSection from '@/components/sections/BenefitsSection'
import CollaborationSection from '@/components/sections/CollaborationSection'
import MembersSection from '@/components/sections/MembersSection'
import { PastEventsSection } from '@/components/sections/PastEventsSection'
import CTASection from '@/components/sections/CTASection'
import FAQSection, { faqItems } from '@/components/sections/FAQSection'
import Footer from '@/components/Footer'
import { nextEvent } from '@/data/upcomingEvents'
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from '@/lib/site'

export default function Home() {
  const websiteId = absoluteUrl('/#website')
  const organizationId = absoluteUrl('/#organization')
  const webPageId = absoluteUrl('/#webpage')
  const eventId = absoluteUrl(`/#${nextEvent.id}`)
  const faqId = absoluteUrl('/#faq')

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: absoluteUrl('/'),
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: 'ja-JP',
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: SITE_NAME,
        url: absoluteUrl('/'),
        description:
          '興味や強み、苦労や失敗を持ち寄り、仲間とコラボレーションや新しい事業を形にするルーキーコーチのコミュニティ',
        logo: {
          '@type': 'ImageObject',
          url: absoluteUrl('/logo-mark.png'),
          width: 512,
          height: 512,
        },
      },
      {
        '@type': 'WebPage',
        '@id': webPageId,
        url: absoluteUrl('/'),
        name: '仲間と新しい挑戦を形にするコーチコミュニティ｜コーチルーキーズ',
        description: SITE_DESCRIPTION,
        isPartOf: { '@id': websiteId },
        about: { '@id': organizationId },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: absoluteUrl('/og.png'),
          width: 1200,
          height: 630,
        },
        mainEntity: [{ '@id': eventId }, { '@id': faqId }],
        inLanguage: 'ja-JP',
      },
      {
        '@type': 'Event',
        '@id': eventId,
        name: nextEvent.title,
        description:
          '活動を始めたルーキーコーチが、興味や強みを持ち寄り、仲間とのつながりや新しいコラボレーションを生み出すオフラインイベント',
        startDate: nextEvent.startAt,
        endDate: nextEvent.endAt,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        image: [absoluteUrl('/og.png')],
        url: absoluteUrl('/'),
        mainEntityOfPage: { '@id': webPageId },
        location: {
          '@type': 'Place',
          name: nextEvent.venue,
          address: {
            '@type': 'PostalAddress',
            addressRegion: '東京都',
            addressCountry: 'JP',
          },
        },
        organizer: {
          '@id': organizationId,
        },
        offers: {
          '@type': 'Offer',
          url: nextEvent.eventUrl,
          price: '1500',
          priceCurrency: 'JPY',
          availability: 'https://schema.org/InStock',
          description: '勉強会参加費（懇親会費別）',
        },
      },
      {
        '@type': 'FAQPage',
        '@id': faqId,
        url: absoluteUrl('/#faq'),
        isPartOf: { '@id': webPageId },
        inLanguage: 'ja-JP',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <Header />
      <main className="min-h-screen">
        <HeroSection />
        <EventMomentsMarquee />
        <div id="concept">
          <ConceptSection />
        </div>
        <div id="activities">
          <ActivitiesSection />
        </div>
        <div id="benefits">
          <BenefitsSection />
        </div>
        <div id="collaborations">
          <CollaborationSection />
        </div>
        <div id="members">
          <MembersSection />
        </div>
        <div id="past-events">
          <PastEventsSection />
        </div>
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
