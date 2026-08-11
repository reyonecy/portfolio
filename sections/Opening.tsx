'use client';

import { Reveal } from '@/lib/animations';
import { personalInfo } from '@/lib/data';

export default function Opening() {
  return (
    <section className="min-h-screen flex items-center pt-24 pb-16">
      <div className="container-narrow">
        <Reveal>
          <p className="eyebrow mb-10">{personalInfo.location}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="heading-display text-[2.75rem] md:text-[4.5rem] lg:text-[5.5rem] mb-10 text-balance">
            Hey, I&apos;m {personalInfo.firstName}.
          </h1>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="body-prose text-pretty max-w-lg">
            {personalInfo.intro}
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-14 flex items-center gap-8">
            <a href="#story" className="link-accent text-sm">
              Read my story
            </a>
            <span className="text-ink-faint text-sm">·</span>
            <a href="#work" className="link-quiet text-sm">
              See my work
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
