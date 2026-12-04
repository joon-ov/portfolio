// ---------------------------------------------------------------------------
// PLACEHOLDER CONTENT — edit this file to make the site yours.
// Every section of the page reads from here.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'J.M. Pulido',
  role: 'Software Engineer | Web Developer',
  location: 'Your City, Country',
  availability: 'Available for new opportunities',
  headline: 'I build clean and user-friendly interfaces that feel effortless to use.',
  intro:
    'I turn ideas into working web experiences, focusing on simple designs, good performance, and attention to detail.',
  stats: [
    { value: '1+', label: 'Years building for the web' },
    { value: '4+', label: 'Personal Projects' },
    { value: '∞', label: 'Cups of coffee' },
  ],
  email: 'hello@example.com',
  github: 'https://github.com/your-username',
  linkedin: 'https://www.linkedin.com/in/your-profile',
  resume: '#',
  image: '/meme.jpg',
}

export const heroTags = [
  'Web Development',
  'UI/UX Design',
  'Responsive Design',
  'API Integration',
]

// Get a free access key at https://web3forms.com and paste it below.
export const contactFormAccessKey = '0c798036-8e61-4632-b446-e540e65cd0ed'

export const navItems = [
  { path: '/', label: 'Home' },
  { path: '/projects', label: 'Projects' },
  { path: '/skills', label: 'Skills' },
]

export const projects = [
  {
    number: '01',
    title: 'AI English Instructor',
    category: 'AI Web Application',
    description:
      'A conversation partner for practicing English. Every reply opens with a correction and a plain-language explanation of any mistakes, then answers naturally. Ships as an installable app, powered by Gemini in production and a local Ollama model for development.',
    tags: ['JavaScript', 'Node.js', 'Gemini API'],
    image: '/projects/english-instructor-ai-assistant.png',
    link: 'https://english-instructor-ai-assistant.vercel.app/',
    personal: true,
  },
  {
    number: '02',
    title: 'HOLA — Social App',
    category: 'Social Platform',
    description:
      'A full-stack social network with a photo-sharing feed, live online presence, one-to-one chat, and editable profiles. Authentication, image storage, and realtime data all run on Supabase.',
    tags: ['Next.js', 'Supabase', 'Tailwind CSS', 'Realtime'],
    image: '/projects/hola-social-app.png',
    link: 'https://social-media-test-six.vercel.app/',
    personal: true,
  },
  {
    number: '03',
    title: 'Project Three',
    category: 'Brand & Portfolio',
    description:
      'A bold single-page site for a creative studio, pairing editorial typography with subtle motion to make the work the hero.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: '/projects/project-3.svg',
    link: 'https://example.com',
  },
  {
    number: '04',
    title: 'Project Four',
    category: 'Mobile Experience',
    description:
      'A companion app concept with calm, card-based screens, thoughtful gestures, and a design system built for small viewports.',
    tags: ['React Native', 'TypeScript', 'UI Motion'],
    image: '/projects/project-4.svg',
    link: 'https://example.com',
  },
  {
    number: '05',
    title: 'Project Five',
    category: 'Landing Page',
    description:
      'A crisp marketing page for a fictional product, pairing bold type with abstract geometry and lightweight interactions.',
    tags: ['Vite', 'CSS', 'JavaScript'],
    image: '/projects/project-5.svg',
    link: 'https://example.com',
  },
]

export const skillGroups = [
  {
    title: 'Stack',
    skills: [
      { name: 'HTML & CSS', icons: ['/skills/html5.svg', '/skills/css3.svg'] },
      { name: 'JavaScript', icons: ['/skills/javascript.svg'] },
      { name: 'React', icons: ['/skills/react.svg'] },
      { name: 'Next.js', icons: ['/skills/nextdotjs.svg'] },
      { name: 'TypeScript', icons: ['/skills/typescript.svg'] },
      { name: 'Tailwind CSS', icons: ['/skills/tailwindcss.svg'] },
      { name: 'Supabase', icons: ['/skills/supabase.svg'] },
      { name: 'PostgreSQL', icons: ['/skills/postgresql.svg'] },
    ],
  },
  {
    title: 'Craft',
    skills: [
      { name: 'Responsive design', icons: ['/skills/responsive-design.svg'], animated: true },
      { name: 'Accessibility', icons: ['/skills/accessibility.svg'], animated: true },
      { name: 'UI animation', icons: ['/skills/ui-animation.svg'], animated: true },
      { name: 'Design systems', icons: ['/skills/design-systems.svg'], animated: true },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git & GitHub', icons: ['/skills/git.svg', '/skills/github.svg'] },
      { name: 'Figma', icons: ['/skills/figma.svg'] },
      { name: 'Vite', icons: ['/skills/vite.svg'] },
      { name: 'npm', icons: ['/skills/npm.svg'] },
      { name: 'VS Code', icons: ['/skills/visualstudiocode.svg'] },
    ],
  },
]
