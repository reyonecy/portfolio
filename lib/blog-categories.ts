export interface Category{
    slug:string;
    name:string;
    description:string;
}



export const categories: Category[] = [
    { slug: 'ai-safety',  name: 'AI Safety & Governance', description: 'Risks, policy, and who decides how AI is used.' },
  { slug: 'new-tech',   name: 'New Technologies',       description: 'What is new in AI and what it changes.' },
  { slug: 'edge-ai',    name: 'Edge AI & Systems',      description: 'AI on real devices, and systems that survive failure.' },
  { slug: 'life-notes', name: 'Life & Reflections',     description: 'Non-technical writing about learning and technology.' },
]


export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}