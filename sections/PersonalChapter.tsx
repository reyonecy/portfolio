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

        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
          <div className="md:col-span-7 md:col-start-1">
            <RevealStagger className="space-y-7">
              {personalStory.paragraphs.map((para, i) => (
                <RevealItem key={i}>
                  <p className="body-prose text-pretty">{para}</p>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>

          <div className="md:col-span-4 md:col-start-9 space-y-6 md:sticky md:top-28">
            <Reveal delay={0.2}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                <Image
                  src="https://images.pexels.com/photos/11067500/pexels-photo-11067500.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Serene and lush green hills of Nepal's picturesque landscape"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="meta-text italic">
                Dang Ghorahi — where I learned to notice things.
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
