'use client';

import Image from 'next/image';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/lib/animations';
import { projects } from '@/lib/data';
import type { Project } from '@/types';

function ProjectCard({ project }: { project: Project }) {
  return (
    <Reveal>
      <article className="group">
        <div className="relative aspect-[16/9] overflow-hidden rounded-sm mb-5 bg-background-subtle">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-700 ease-out"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <p className="eyebrow mb-2">{project.category}</p>
        <h3 className="font-serif text-xl text-ink mb-2">{project.title}</h3>
        <p className="text-ink-soft leading-relaxed text-[0.95rem] mb-3">{project.description}</p>
        <p className="text-ink-soft leading-relaxed text-[0.9rem] italic mb-4">{project.why}</p>
        <div className="flex items-center gap-5">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-accent transition-colors duration-300"
            >
              <Github size={14} />
              Code
              <ArrowUpRight size={13} />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-accent transition-colors duration-300"
            >
              <ExternalLink size={14} />
              Live
            </a>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export default function SelectedWork() {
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

        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}