'use client';

import { Github, Linkedin, Instagram, Twitter, Mail, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/lib/animations';
import { personalInfo } from '@/lib/data';

export default function Contact() {
  return (
    <section id="contact" className="section-spacing bg-background-warm">
      <div className="container-narrow text-center">
        <Reveal>
          <p className="eyebrow mb-6">Contact</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="heading-section text-3xl md:text-5xl mb-6 text-balance">
            Have an idea, an opportunity, or just want to say hello?
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="body-prose mb-12 max-w-md mx-auto text-pretty">
            I read every message. The best way to reach me is by email, but I am around on the usual places too.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <a
            href={`mailto:${personalInfo.email}`}
            className="font-serif text-2xl md:text-3xl text-ink link-accent inline-block"
          >
            {personalInfo.email}
          </a>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="flex items-center justify-center gap-6 mt-12">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-ink-soft hover:text-accent transition-colors duration-300"
            >
              <Github size={16} />
              GitHub
              <ArrowUpRight size={13} />
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-ink-soft hover:text-accent transition-colors duration-300"
            >
              <Linkedin size={16} />
              LinkedIn
              <ArrowUpRight size={13} />
            </a>
            <a
              href={personalInfo.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-ink-soft hover:text-accent transition-colors duration-300"
            >
              <Instagram size={16} />
              Instagram
              <ArrowUpRight size={13} />
            </a>
            <a
              href={personalInfo.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-ink-soft hover:text-accent transition-colors duration-300"
            >
              <Twitter size={16} />
              Twitter
              <ArrowUpRight size={13} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
