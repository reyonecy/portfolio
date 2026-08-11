'use client';

import { Reveal } from '@/lib/animations';
import { transition } from '@/lib/data';

export default function Transition() {
  return (
    <section className="section-spacing-tight">
      <div className="container-narrow text-center">
        <Reveal>
          <div className="w-px h-16 bg-line mx-auto mb-12" />
        </Reveal>
        <Reveal delay={0.15}>
          <p className="heading-section text-2xl md:text-4xl text-balance italic font-light">
            {transition.text}
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="body-prose mt-6 max-w-md mx-auto text-pretty">
            {transition.sub}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
