'use client';

import { Reveal } from '@/lib/animations';
import { professionalIntro } from '@/lib/data';

export default function ProfessionalIntro() {
  return (
    <section id="work" className="section-spacing">
      <div className="container-wide">
        <Reveal>
          <p className="eyebrow mb-6">02 — Professional</p>
        </Reveal>

        <div className="grid md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-5">
            <Reveal delay={0.1}>
              <h2 className="heading-section text-3xl md:text-5xl text-balance">
                {professionalIntro.heading}
              </h2>
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <Reveal delay={0.2}>
              <p className="body-prose mb-8 text-pretty">{professionalIntro.body}</p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="border-l-2 border-accent-soft pl-5">
                <p className="text-ink-soft leading-relaxed text-[0.95rem] italic">
                  {professionalIntro.focus}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
