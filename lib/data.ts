import { Project, Experience, Education, SkillGroup, PersonalInterest } from '@/types';

export const personalInfo = {
  name: 'Reyone Chaudhary',
  firstName: 'Reyone',
  role: 'Data & AI Developer',
  email: 'reyonechaudhary@gmail.com',
  phone: '+977 9849183153',
  location: 'Kathmandu, Nepal',
  intro: "I'm a student of computer science who focuses on technology as a whole, looking at how software, data, or AI can solve complex problems and create real value. From my view, the question of 'why' must always come before 'how' when building anything.",

  social: {
    github: 'https://github.com/reyonecy',
    linkedin: 'https://www.linkedin.com/in/reyone-chaudhary-359038271/',
    instagram: 'https://www.instagram.com/reyone_350/',
    twitter: 'https://x.com/reyonecy',
  },
};

export const personalStory = {
  heading: 'Beyond the code',
  paragraphs: [
    "I was born in Dang Ghorahi, a valley in the midwestern hills of Nepal known as the largest valley in Nepal and often cited as the second-largest in Asia. Growing up amidst its slow-moving rivers, wide fields, and the distinct quiet of a small town taught me to notice the small things a habit of close attention that still shapes how I see the world.",
    "I came to computer science sideways. I became captivated by technologies, their internal workings, and how their sheer abstractness makes people's lives easier without them ever realizing it. For me, understanding how these invisible layers function is a natural extension of my curiosity about patterns and systems.",
    "Outside of building things, I read for pure curiosity delving into anything that surprises or interests me, from the complexities of life, the good and the bad, to the story of how humanity got to where it is today. I also play the guitar and piano, singing and playing the songs I love brings me a deep sense of peace and joy. I value understanding over impressing, and in both my life and my work, I simply try to keep things honest."
  ],
  interests: [
    { title: 'Reading', description: 'Driven by pure curiosity delving into anything that surprises or interests me, from the complexities of life, the good and the bad, to philosophy and how humanity got to where it is today.' },
     { title: 'Photography', description: 'Capturing things that reveal beautiful stories or intricate patterns when closely observed, focusing on the detailed textures of nature, animals, plants, and quiet subjects.' },
    { title: 'Music', description: 'Playing the guitar and piano; singing and playing the songs I love brings me a deep sense of peace and joy.' },
    { title: 'Fitness', description: 'Working out for myself it keeps me healthy, highly energetic, and confident.' },
    { title: 'Teaching', description: 'Truly enjoy helping others by understanding their perspective on a topic, finding relatable ways to connect with them, and breaking concepts down in a language they can genuinely understand.' },
  ] as PersonalInterest[],

};

export const transition = {
  text: 'Eventually, curiosity became work.',
  sub: 'What started as a desire to understand things turned into a practice of building things.',
};

export const professionalIntro = {
  heading: 'Building and Learning things',
  body: "I work at the intersection of data and software development, moving between the two as the problem demands. Some days that means building systems that help people understand information, make decisions, and notice patterns they'd miss on their own; other days it's writing the software that gets those systems into something usable. Most of my work sits somewhere between analysis and engineering, taking a real, messy problem and shaping it into something that actually works. I care about clarity. I would rather build something small that works well than something large that no one understands.",
  focus: "Right now I'm going deeper into AI i.e classical machine learning and deep learning, and how they're actually applied, alongside AI safety and human-centric AI: what's possible, and what the real risks are.",
};

export const experiences: Experience[] = [
  {
    id: '1',
    role: 'Data Analyst | Sotware Developer',
    organization: 'Glacier Systems Inc',
    period: 'Dec 2025 — Present',
    description: 'Working across data and software as the problem requires  building the pipelines that clean and consolidate data, and the applications that put it in front of the people who need it.',
    workedOn: 'Designing data pipelines that turn raw, scattered sources into reliable reporting, and building the Power BI dashboards that surface it for stakeholders. Alongside that, a vendor management platform built in Django and Django REST Framework, with interfaces connecting frontend views to backend logic.',
    learned: "Good data and good software are the same problem seen from two sides. A pipeline nobody trusts is as useless as a dashboard with nothing reliable behind it.",
    technologies: ['Python', 'Django', 'Django REST Framework', 'Power BI', 'Tailwind CSS'],
  },
{
    id: '2',
    role: 'AI Knowledge Engineer',
    organization: 'Diyo AI',
    period: 'Oct 2024 — Feb 2025',
    description: 'Helped build the knowledge base behind a RAG-based chatbot, the layer that decides what the model actually knows.',
    workedOn: "Collecting and structuring information from client websites and documents, organizing it for retrieval, and running quality checks comparing the chatbot's answers against the source material.",
    learned: 'A language model is only as good as what you feed it. Most of the real work in a RAG system is librarianship, not machine learning.',
    technologies: ['RAG', 'Firecrawl', 'Knowledge Base Design', 'QA'],
  },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'RideFix',
    description: 'A platform connecting vehicle owners with verified repair workshops, from request to payment.',
    longDescription: 'A full-stack application that takes the vehicle repair process online — owners submit repair requests, workshops accept and manage them through a dashboard, and both sides track progress in real time. Includes secure digital payments through Khalti.',
    why: 'Getting a vehicle repaired usually means a lot of back-and-forth with no visibility into progress. I wanted to build a system where both sides could see exactly where things stood.',
    learned: 'Two-sided platforms are really two products in one. The owner-facing flow and the workshop dashboard needed to feel completely different while sharing the same backend.',
    image: '/projectspics/ridefix.png',
    category: 'Full-Stack Development',
    technologies: ['Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Zustand', 'Tailwind CSS'],
    github: 'https://github.com/reyonecy/ridefix',
    featured: true,
    size: 'large',
  },
  {
    id: '2',
    title: 'Chariblock',
    description: 'A decentralized charity platform combining blockchain transparency with a Django backend.',
    why: 'Charitable giving mostly runs on trust alone. I wanted to see what it looks like when a donation can actually be verified instead of just promised.',
    learned: 'Blockchain and a conventional backend solve different problems and need to be treated that way. The chain handles trust; Django handles everything that needs to be fast and flexible.',
    image: '/projectspics/chariblock.png',
    category: 'Full-Stack Development',
    technologies: ['Next.js', 'Django', 'Solidity', 'Hardhat', 'Web3'],
    github: 'https://github.com/reyonecy/chariblock',
    featured: true,
    size: 'small',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    label: 'Building',
    items: ['Next.js', 'React', 'TypeScript', 'Django', 'REST APIs'],
  },
  {
    label: 'Data',
    items: ['Python', 'SQL', 'PostgreSQL', 'Pandas', 'Power BI', 'Tableau'],
  },
  {
    label: 'Machine Learning',
    items: ['Scikit-Learn', 'TensorFlow', 'PyTorch', 'OpenCV', 'YOLO', 'NLP'],
  },
  {
    label: 'Infrastructure',
    items: ['Git', 'Docker', 'Linux', 'Google Colab', 'Jupyter'],
  },
];

export const currentlyExploring = {
  heading: 'Currently exploring',
  items: [
    'How to build systems that refuse to fall over: scalable, fault-tolerant architecture, and the art of designing for the day something inevitably breaks.',
    'Edge AI: what happens when intelligence moves out of the data center and onto the device in your hand, and where its limits (power, memory, latency) force clever trade-offs.',
    'AI safety, governance and risk: trying to understand the world AI is about to create, what could go wrong, what could go remarkably right, and who gets to decide.',
  ],
};

export const education: Education[] = [
  {
    degree: 'BSc. Computer Science and Information Technology',
    institution: 'Tribhuvan University',
    duration: '2022 — 2026',
    coursework: ['Machine Learning', 'Data Mining', 'Database Systems', 'Statistics', 'Artificial Intelligence'],
  },
  {
    degree: 'High School — Science with Mathematics',
    institution: 'Gorkha International College',
    duration: '2019 — 2021',
  },
];

export const aboutPage = {
  whoIAm: [
    "My name is Reyone Chaudhary. I was born in Dang Ghorahi, a valley in midwestern Nepal, and I am in my final years of studying computer science at Tribhuvan University in Kathmandu.",
    "I came to this field because I wanted to understand how things work — not just use them. Data and machine learning gave me a way to ask questions and actually get answers back, and that feeling has not worn off.",
  ],
  background: [
    "I grew up in Dang Ghorahi, a valley town surrounded by green hills and wide fields. It is a calm place. Growing up there, I spent a lot of time outdoors — walking, watching the seasons change, and learning to notice the kind of small details that most people walk past.",
    "I think that is why I gravitated toward data. It is a way of noticing carefully, and of taking what you noticed and turning it into something you can show someone else.",
  ],
  whatIEnjoy: [
    "I enjoy the slow part of the work — the part where you are not building anything yet, just sitting with a problem and trying to see its shape.",
    "I read a lot. Not only technical books, but essays and philosophy. I think good engineering has a lot in common with good writing: both reward clarity, patience, and the willingness to cut things out.",
    "I take photographs. Mostly of streets, mostly in the morning. It is a way of paying attention.",
  ],
  learning: [
    "I am currently going deeper into the foundations of deep learning — not just using frameworks, but understanding the math and the mechanics underneath them.",
    "I am also learning to write more about what I study. I have found that teaching is the most honest test of understanding.",
  ],
  workingOn: [
    "I am working on a few computer vision projects that deal with real-world, uncontrolled environments — where the lighting changes, the angles shift, and the model has to cope.",
    "I am also contributing to small open-source tools when I can. It is a quiet way to be part of something larger than my own work.",
  ],
};
