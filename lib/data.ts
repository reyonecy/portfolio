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
  heading: 'Building things',
  body: "I work with data and machine learning. I build systems that help people understand information, make decisions, and notice patterns they would miss on their own. Most of my work sits somewhere between analysis and engineering — taking a real, messy problem and shaping it into something a model or a dashboard can actually work with. I care about clarity. I would rather build something small that works well than something large that no one understands.",
  focus: "Right now I'm working deeper in computer vision and applied deep learning — moving from using models to understanding how they work, and occasionally how to improve them.",
};

export const experiences: Experience[] = [
  {
    id: '1',
    role: 'Data Analyst Intern',
    organization: 'Tech Company',
    period: '2024 — Present',
    description: 'Working with datasets that describe real behaviour, and trying to ask better questions of them.',
    workedOn: 'Building predictive models, cleaning data pipelines, and creating visualizations that people can actually use to make decisions.',
    learned: 'Most of the work is asking the right question. A good model on the wrong question is worse than a simple answer to the right one.',
    technologies: ['Python', 'Pandas', 'Scikit-Learn', 'Power BI'],
  },
  {
    id: '2',
    role: 'ML Research Contributor',
    organization: 'Open Source Projects',
    period: '2023 — Present',
    description: 'Contributing to machine learning libraries and research projects in my own time.',
    workedOn: 'Reviewing implementations, reproducing papers, and writing small tools that make experiments easier to run.',
    learned: "Reading other people's code teaches you more than writing your own. Open source is a long, patient conversation.",
    technologies: ['Python', 'PyTorch', 'Git'],
  },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Predictive Analytics Dashboard',
    description: 'A dashboard that processes large datasets and surfaces predictive insights.',
    longDescription: 'A comprehensive analytics dashboard built to take large, unstructured datasets and turn them into something a person can read at a glance — with predictive models running underneath to flag what is likely to happen next.',
    why: 'I wanted to understand what happens after the model. A prediction is useless if no one can see it or act on it.',
    learned: 'The interface matters as much as the algorithm. A good model behind a confusing dashboard changes nothing.',
    image: '/projectspics/gharbikri.png',
    category: 'Data Analytics',
    technologies: ['Python', 'Pandas', 'Scikit-Learn', 'Power BI'],
    github: 'https://github.com/reyonecy',
    featured: true,
    size: 'large',
  },
  {
    id: '2',
    title: 'Object Detection with YOLO',
    description: 'Real-time object detection for images and video streams.',
    why: 'I wanted to see how a model perceives the world in real time — not on a benchmark, but on a live camera feed.',
    learned: 'Speed and accuracy are always a trade-off. Real-time systems force you to choose what you actually care about.',
    image: '/projectspics/orangepass.png',
    category: 'Computer Vision',
    technologies: ['Python', 'YOLO', 'OpenCV', 'TensorFlow'],
    github: 'https://github.com/reyonecy',
    featured: true,
    size: 'small',
  },
  {
    id: '3',
    title: 'Sentiment Analysis Engine',
    description: 'An NLP tool that reads text and surfaces the emotional tone underneath.',
    why: 'Language carries more than information. I wanted to see whether a model could pick up on the texture of what people say.',
    learned: 'Sentiment is not a number. Reducing language to a score is useful, but it is never the whole truth.',
    image: '/projectspics/connectcircle.png',
    category: 'AI Applications',
    technologies: ['Python', 'NLTK', 'TensorFlow', 'Pandas'],
    github: 'https://github.com/reyonecy',
    featured: true,
    size: 'small',
  },
];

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
    'Going deeper into how transformer models actually work — not just using them, but reading the papers and re-implementing parts from scratch.',
    'Applied computer vision for real-world, messy environments — not benchmarks, but actual cameras and actual light.',
    'Writing more about what I learn. I have found that explaining things clearly is the fastest way to find out what I do not understand.',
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
