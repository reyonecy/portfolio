'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { personalInfo } from '@/lib/data';

export default function Opening() {
  const reduceMotion = useReducedMotion();

  const Wrap = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
    if (reduceMotion) return <>{children}</>;
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    );
  };

  return (
    <section className="min-h-screen flex items-center pt-24 pb-16">
      <div className="container-narrow">
        <Wrap>
          <p className="eyebrow mb-10">{personalInfo.location}</p>
        </Wrap>
        <Wrap delay={0.1}>
          <h1 className="heading-display text-[2.75rem] md:text-[4.5rem] lg:text-[5.5rem] mb-10 text-balance">
            Hey, I&apos;m {personalInfo.firstName}.
          </h1>
        </Wrap>
        <Wrap delay={0.25}>
          <p className="body-prose text-pretty max-w-lg">{personalInfo.intro}</p>
        </Wrap>
        <Wrap delay={0.4}>
          <div className="mt-14 flex items-center gap-8">
            <a href="#story" className="link-accent text-sm">Read my story</a>
            <span className="text-ink-faint text-sm">·</span>
            <a href="#work" className="link-quiet text-sm">See my work</a>
          </div>
        </Wrap>
      </div>
    </section>
  );
}