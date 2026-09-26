'use client';

import Image from 'next/image';
import { Reveal, RevealStagger, RevealItem } from '@/lib/animations';
import { personalStory } from '@/lib/data';

export default function PersonalChapter() {
  return (
    <section id="story" className="section-spacing bg-background-warm">
      <div className="container-wide">
        <Reveal>
          <p className="eyebrow mb-6">01 — Personal</p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="heading-section text-3xl md:text-5xl mb-16 max-w-2xl text-balance">
            {personalStory.heading}
          </h2>
        </Reveal>

          <div className="space-y-16">
            <div>
              <RevealStagger className="space-y-7">
                {personalStory.paragraphs.map((para, i) => (
                  <RevealItem key={i}>
                    <p className="body-prose text-pretty">{para}</p>
                  </RevealItem>
                ))}
              </RevealStagger>
            </div>

            <div className="space-y-4">
              <Reveal delay={0.2}>
                <div className="relative aspect-[16/9] overflow-hidden rounded-sm">
                  <Image
                    src="/my_place.jpg"
                    alt="View of my place"
                    fill
                    className="object-cover mask-image-[radial-gradient(circle,black_50%,transparent_100%)]"
                    sizes="100vw"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.3}>
                <p className="meta-text italic flex text-center">
                  The place where I grew up, I would lose myself for hours gazing at the horizon where the massive green fields and hills met the endless sky.
                </p>
              </Reveal>
            </div>
          </div>

        <div className="mt-24">
          <Reveal>
            <p className="eyebrow mb-8">Things I care about</p>
          </Reveal>
          <RevealStagger className="grid sm:grid-cols-2 gap-x-12 gap-y-8 max-w-3xl">
            {personalStory.interests.map((interest) => (
              <RevealItem key={interest.title}>
                <div>
                  <h3 className="font-serif text-xl text-ink mb-2">{interest.title}</h3>
                  <p className="text-ink-soft leading-relaxed text-[0.95rem]">{interest.description}</p>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </div>
    </section>
  );
}
