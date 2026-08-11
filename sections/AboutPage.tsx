'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Reveal, RevealStagger, RevealItem } from '@/lib/animations';
import { aboutPage, education, personalInfo } from '@/lib/data';

function StoryBlock({
  label,
  paragraphs,
}: {
  label: string;
  paragraphs: string[];
}) {
  return (
    <div className="grid md:grid-cols-12 gap-6 md:gap-12 mb-20">
      <div className="md:col-span-3">
        <p className="eyebrow md:sticky md:top-28">{label}</p>
      </div>
      <div className="md:col-span-9">
        <RevealStagger className="space-y-6">
          {paragraphs.map((para, i) => (
            <RevealItem key={i}>
              <p className="body-prose text-pretty">{para}</p>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <section className="pt-32 pb-20">
      <div className="container-wide">
        <Reveal>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-ink transition-colors duration-300 mb-16"
          >
            <ArrowLeft size={15} />
            Back home
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="eyebrow mb-6">About</p>
        </Reveal>
        <Reveal delay={0.15}>
          <h1 className="heading-display text-[2.5rem] md:text-[4rem] mb-20 max-w-2xl text-balance">
            A longer version of the story.
          </h1>
        </Reveal>

        <div className="grid md:grid-cols-12 gap-10 md:gap-16 mb-24">
          <div className="md:col-span-7">
            <Reveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                <Image
                  src="/profile.jpg"
                  alt={personalInfo.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-5 md:pt-8">
            <Reveal delay={0.2}>
              <p className="font-serif text-2xl text-ink leading-snug mb-8 text-balance">
                {personalInfo.name}
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="meta-text mb-1">{personalInfo.role}</p>
              <p className="meta-text mb-1">{personalInfo.location}</p>
              <a href={`mailto:${personalInfo.email}`} className="meta-text link-quiet inline-block mt-3">
                {personalInfo.email}
              </a>
            </Reveal>
          </div>
        </div>

        <StoryBlock label="Who I am" paragraphs={aboutPage.whoIAm} />
        <StoryBlock label="Background" paragraphs={aboutPage.background} />
        <StoryBlock label="What I enjoy" paragraphs={aboutPage.whatIEnjoy} />
        <StoryBlock label="What I'm learning" paragraphs={aboutPage.learning} />
        <StoryBlock label="What I'm working on" paragraphs={aboutPage.workingOn} />

        <div className="mt-24">
          <Reveal>
            <p className="eyebrow mb-8">Education</p>
          </Reveal>
          <RevealStagger className="space-y-10 max-w-2xl">
            {education.map((edu, i) => (
              <RevealItem key={i}>
                <div>
                  <h3 className="font-serif text-xl text-ink mb-1">{edu.degree}</h3>
                  <p className="meta-text">{edu.institution} · {edu.duration}</p>
                  {edu.coursework && (
                    <p className="text-ink-soft text-[0.9rem] mt-2 leading-relaxed">
                      {edu.coursework.join(' · ')}
                    </p>
                  )}
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>

        <div className="mt-20 pt-12 border-t border-line">
          <Reveal>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="relative aspect-[3/2] overflow-hidden rounded-sm">
                  <Image
                    src="https://images.pexels.com/photos/15040423/pexels-photo-15040423.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Aerial view of picturesque rural fields with terraced landscapes in Nepal"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <p className="meta-text italic mt-3">The valley, somewhere quiet.</p>
              </div>
              <div className="md:pt-12">
                <p className="body-prose italic text-pretty">
                  &ldquo;I care more about understanding than impressing, and I try to keep things honest.&rdquo;
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
