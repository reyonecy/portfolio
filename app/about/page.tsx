import type { Metadata } from 'next';
import AboutPage from '@/sections/AboutPage';

export const metadata: Metadata = {
  title: 'About — Reyone Chaudhary',
  description: 'A more personal look at who Reyone is, where he comes from, and what he cares about.',
};

export default function About() {
  return <AboutPage />;
}
