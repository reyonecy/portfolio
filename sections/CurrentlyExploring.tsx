'use client';

import { Reveal, RevealStagger, RevealItem } from '@/lib/animations';
import { currentlyExploring } from '@/lib/data';

export default function CurrentlyExploring() {
  return (
    <section className="section-spacing">
      <div className="container-wide">
        <Reveal>
          <p className="eyebrow mb-6">{currentlyExploring.heading}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="heading-section text-3xl md:text-4xl mb-12 max-w-xl text-balance">
            Where I am headed next.
          </h2>
        </Reveal>

        <RevealStagger className="space-y-8 max-w-2xl">
          {currentlyExploring.items.map((item, i) => (
            <RevealItem key={i}>
              <div className="flex gap-5">
                <span className="meta-text shrink-0 pt-1">0{i + 1}</span>
                <p className="body-prose text-pretty">{item}</p>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
