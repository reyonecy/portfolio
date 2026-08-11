'use client';

import Image from 'next/image';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/lib/animations';
import { projects } from '@/lib/data';
import type { Project } from '@/types';

function FeaturedProject({ project }: { project: Project }) {
  return (
    <Reveal>
      <article className="group">
        <div className="relative aspect-[16/10] overflow-hidden rounded-sm mb-8 bg-background-subtle">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
            sizes="(max-width: 768px) 100vw, 66vw"
          />
        </div>

        <div className="grid md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-5">
            <p className="eyebrow mb-3">{project.category}</p>
            <h3 className="heading-section text-2xl md:text-3xl mb-2">{project.title}</h3>
            <div className="flex items-center gap-4 mt-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm text-ink-soft hover:text-accent transition-colors duration-300"
                >
                  <Github size={15} />
                  Code
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm text-ink-soft hover:text-accent transition-colors duration-300"
                >
                  <ExternalLink size={15} />
                  Live
                </a>
              )}
            </div>
          </div>

          <div className="md:col-span-7">
            <p className="body-prose mb-6 text-pretty">{project.longDescription || project.description}</p>
            <div className="space-y-4">
              <div>
                <p className="eyebrow mb-1.5">Why I built it</p>
                <p className="text-ink-soft leading-relaxed text-[0.95rem]">{project.why}</p>
              </div>
              {project.learned && (
                <div>
                  <p className="eyebrow mb-1.5">What I learned</p>
                  <p className="text-ink-soft leading-relaxed text-[0.95rem] italic">{project.learned}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function SupportingProject({ project }: { project: Project }) {
  return (
    <Reveal>
      <article className="group">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm mb-5 bg-background-subtle">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <p className="eyebrow mb-2">{project.category}</p>
        <h3 className="font-serif text-xl text-ink mb-2">{project.title}</h3>
        <p className="text-ink-soft leading-relaxed text-[0.95rem] mb-3">{project.description}</p>
        <p className="text-ink-soft leading-relaxed text-[0.9rem] italic mb-4">{project.why}</p>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm text-ink-soft hover:text-accent transition-colors duration-300"
          >
            <Github size={14} />
            Code
            <ArrowUpRight size={13} />
          </a>
        )}
      </article>
    </Reveal>
  );
}

export default function SelectedWork() {
  const featured = projects.find((p) => p.size === 'large') || projects[0];
  const supporting = projects.filter((p) => p.size !== 'large');

  return (
    <section className="section-spacing">
      <div className="container-wide">
        <Reveal>
          <p className="eyebrow mb-6">Selected work</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="heading-section text-3xl md:text-4xl mb-20 max-w-xl text-balance">
            A few things I have built, and what each one taught me.
          </h2>
        </Reveal>

        <div className="space-y-24">
          <FeaturedProject project={featured} />

          <div className="grid md:grid-cols-2 gap-10 md:gap-16">
            {supporting.map((project) => (
              <SupportingProject key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
