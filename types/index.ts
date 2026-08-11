export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  why: string;
  learned?: string;
  image: string;
  category: string;
  technologies: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  size?: 'large' | 'small';
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  workedOn: string;
  learned?: string;
  technologies?: string[];
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  coursework?: string[];
}

export interface PersonalInterest {
  title: string;
  description: string;
}

export interface PhotoMoment {
  url: string;
  alt: string;
  caption?: string;
}
