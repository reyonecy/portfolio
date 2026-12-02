import type { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/lib/site';
import { Analytics } from '@vercel/analytics/next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz', 'SOFT'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Reyone Chaudhary | Data & AI Developer',
    template: '%s | Reyone Chaudhary',
  },
  alternates: { types: { 'application/rss+xml': '/feed.xml' } },
  description: 'Data Enthusiast, AI Developer, and ML Engineer specializing in machine learning, data analytics, and building intelligent systems.',
  keywords: ['Data Science', 'Machine Learning', 'AI', 'Deep Learning', 'Python', 'TensorFlow', 'Computer Vision'],
  authors: [{ name: 'Reyone Chaudhary' }],
  openGraph: {
    title: 'Reyone Chaudhary | Data & AI Developer',
    description: 'Data Enthusiast, AI Developer, and ML Engineer specializing in machine learning, data analytics, and building intelligent systems.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Reyone Chaudhary | Data & AI Developer',
    description: 'Data Enthusiast, AI Developer, and ML Engineer specializing in machine learning, data analytics, and building intelligent systems.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="bg-background text-ink font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Analytics/>
      </body>
    </html>
  );
}
