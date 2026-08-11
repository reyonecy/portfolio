'use client';

import { Reveal, RevealStagger, RevealItem } from '@/lib/animations';
import { experiences } from '@/lib/data';

export default function Experience() {
  return (
    <section className="section-spacing bg-background-warm">
      <div className="container-wide">
        <Reveal>
          <p className="eyebrow mb-6">Experience</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="heading-section text-3xl md:text-4xl mb-16 max-w-xl text-balance">
            A short path, but an honest one.
          </h2>
        </Reveal>

        <RevealStagger className="space-y-16">
          {experiences.map((exp) => (
            <RevealItem key={exp.id}>
              <article className="grid md:grid-cols-12 gap-6 md:gap-12">
                <div className="md:col-span-3">
                  <p className="meta-text">{exp.period}</p>
                  <p className="meta-text mt-1">{exp.organization}</p>
                </div>

                <div className="md:col-span-9">
                  <h3 className="font-serif text-2xl text-ink mb-3">{exp.role}</h3>
                  <p className="body-prose mb-5 text-pretty">{exp.description}</p>

                  <div className="space-y-4">
                    <div>
                      <p className="eyebrow mb-1.5">What I worked on</p>
                      <p className="text-ink-soft leading-relaxed text-[0.95rem]">{exp.workedOn}</p>
                    </div>
                    {exp.learned && (
                      <div>
                        <p className="eyebrow mb-1.5">What I learned</p>
                        <p className="text-ink-soft leading-relaxed text-[0.95rem] italic">{exp.learned}</p>
                      </div>
                    )}
                    {exp.technologies && (
                      <div className="flex flex-wrap gap-x-4 gap-y-1 pt-2">
                        {exp.technologies.map((tech) => (
                          <span key={tech} className="text-sm text-ink-faint">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
