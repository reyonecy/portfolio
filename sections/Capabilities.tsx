'use client';

import { Reveal, RevealStagger, RevealItem } from '@/lib/animations';
import { skillGroups } from '@/lib/data';

export default function Capabilities() {
  return (
    <section className="section-spacing bg-background-warm">
      <div className="container-wide">
        <Reveal>
          <p className="eyebrow mb-6">Capabilities</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="heading-section text-3xl md:text-4xl mb-16 max-w-xl text-balance">
            The tools I reach for, grouped by what they help me do.
          </h2>
        </Reveal>

        <RevealStagger className="grid sm:grid-cols-2 gap-x-12 gap-y-10 max-w-4xl">
          {skillGroups.map((group) => (
            <RevealItem key={group.label}>
              <div>
                <h3 className="font-serif text-xl text-ink mb-3">{group.label}</h3>
                <p className="text-ink-soft leading-relaxed text-[0.95rem]">
                  {group.items.join(', ')}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
