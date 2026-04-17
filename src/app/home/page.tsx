import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeasonalHero from './components/SeasonalHero';
import StorySection from './components/StorySection';
import PrimaryCTA from './components/PrimaryCTA';
import CoordinatorIntro from './components/CoordinatorIntro';
import SecondaryCTA from './components/SecondaryCTA';
import TestimonialPull from './components/TestimonialPull';

// Story data — each full-page section of the event day
const STORY_SECTIONS = [
  {
    id: 'approach',
    time: 'Morning',
    label: 'Before guests arrive',
    caption:
      'Every place setting aligned, every floral arrangement positioned, every lighting cue tested — while you savor your final quiet moments.',
    subCaption:
      'Our team arrives hours before the first arrival. The venue transforms in peaceful stillness as preparation unfolds.',
    image:
      'https://picsum.photos/seed/morning/1920/1080',
    imageAlt:
      'Elegant event space with perfectly arranged table settings in soft morning light',
    align: 'left' as const,
  },
  {
    id: 'process',
    time: 'Midday',
    label: 'The space comes alive',
    caption:
      'Musicians tuning in the garden. Catering teams gliding through service doors. The venue shifts from preparation to anticipation.',
    subCaption:
      'Vendors briefed, timelines confirmed, every transition choreographed. The space becomes your vision realized.',
    image:
      'https://picsum.photos/seed/midday/1920/1080',
    imageAlt:
      'Beautiful outdoor event space with elegant furnishings and natural light',
    align: 'right' as const,
  },
  {
    id: 'celebration',
    time: 'Evening',
    label: 'Golden hour',
    caption:
      'Conversations flowing, toasts resonating, candlelight dancing across faces. Everything flows exactly as you imagined.',
    subCaption:
      'Each moment guided seamlessly. You simply move from joy to joy without a single logistical thought.',
    image:
      'https://picsum.photos/seed/evening/1920/1080',
    imageAlt:
      'Warmly lit celebration with guests enjoying an elegant evening gathering',
    align: 'left' as const,
  },
];

export default function HomePage() {
  return (
    <main>
      <Header />

      {/* Seasonal full-viewport hero */}
      <SeasonalHero />

      {/* Story sections: Approach → Process → Celebration */}
      {STORY_SECTIONS.map((section) => (
        <StorySection
          key={section.id}
          id={section.id}
          time={section.time}
          label={section.label}
          caption={section.caption}
          subCaption={section.subCaption}
          image={section.image}
          imageAlt={section.imageAlt}
          align={section.align}
        />
      ))}

      {/* PRIMARY CTA — emotional peak after celebration */}
      <PrimaryCTA />

      {/* Evening finale section */}
      <StorySection
        id="stories"
        time="Night"
        label="The evening concludes"
        caption="Final dances shared, farewells exchanged, and lasting memories made — precisely as you envisioned."
        subCaption="Our team remains until the final guest departs, every vendor concludes, and every detail finds its close."
        image="https://picsum.photos/seed/night/1920/1080"
        imageAlt="Evening celebration concluding with warm ambient lighting and departing guests"
        align="right"
      />

      {/* Testimonial pull-quote */}
      <TestimonialPull />

      {/* Coordinator introduction */}
      <CoordinatorIntro />

      {/* SECONDARY CTA — See full celebration stories */}
      <SecondaryCTA />

      <Footer />
    </main>
  );
}