import { Github, Linkedin, Instagram, Twitter, Mail } from 'lucide-react';
import { personalInfo } from '@/lib/data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-background-warm">
      <div className="container-wide py-16">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div>
            <p className="font-serif text-xl text-ink">{personalInfo.name}</p>
            <p className="meta-text mt-1">{personalInfo.location}</p>
            <a
              href={`mailto:${personalInfo.email}`}
              className="meta-text mt-3 inline-block link-quiet"
            >
              {personalInfo.email}
            </a>
          </div>

          <div className="flex items-start gap-5">
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-ink-faint hover:text-accent transition-colors duration-300"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-faint hover:text-accent transition-colors duration-300"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-faint hover:text-accent transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={personalInfo.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-faint hover:text-accent transition-colors duration-300"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href={personalInfo.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-faint hover:text-accent transition-colors duration-300"
              aria-label="Twitter"
            >
              <Twitter size={18} />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-line">
          <p className="meta-text">© {currentYear} {personalInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
