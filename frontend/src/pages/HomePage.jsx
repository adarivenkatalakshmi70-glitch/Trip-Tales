import { HeroStory } from '../sections/home/HeroStory'
import { EditorialNarrative } from '../sections/home/EditorialNarrative'
import { DestinationsShowcase } from '../sections/home/DestinationsShowcase'
import { JourneyComposer } from '../sections/home/JourneyComposer'
import { ClosingInvitation } from '../sections/home/ClosingInvitation'

/**
 * Trip Tales India Home / Landing Page.
 * Flows seamlessly from sunlit Udaipur opening to editorial philosophy,
 * regional filmstrip, interactive journey composer, and closing invitation.
 */
export function HomePage() {
  return (
    <>
      <HeroStory />
      <EditorialNarrative />
      <DestinationsShowcase />
      <JourneyComposer />
      <ClosingInvitation />
    </>
  )
}
