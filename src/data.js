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
  github: 'https://github.com/joon-ov',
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
      'A web app for practicing English conversation, where the AI corrects your message, explains your mistakes, and then responds naturally.',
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
      'A social web app for sharing posts and connecting with people online.',
    tags: ['TypeScript', 'Tailwind CSS', 'Next.js', 'Supabase'],
    image: '/projects/hola-social-app.png',
    link: 'https://social-media-test-six.vercel.app/',
    personal: true,
  },
  {
    number: '03',
    title: 'HALO',
    category: 'Product Landing Page',
    description:
      'A landing page built to introduce and promote HALO product, a smart lunch box concept that keeps meals at the right temperature.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: '/projects/halo.png',
    link: 'https://joon-ov.github.io/HALO/',
    personal: true,
  },
  {
    number: '04',
    title: 'WarmBite',
    category: 'E-commerce Storefront',
    description:
      'A single-product storefront built to introduce and sell WarmBite, a smart heated lunch box.',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'Tailwind CSS'],
    image: '/projects/warmbite.png',
    link: 'https://warmbite-psi.vercel.app',
    personal: true,
  },
  {
    number: '05',
    title: 'Coming Soon',
    category: 'In Development',
    description: 'A new project currently in development. Details will be added soon.',
    tags: ['In Progress'],
    image: '/projects/project-5.svg',
    link: '#',
    inDevelopment: true,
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
      { name: 'OpenCode', icons: ['/skills/opencode.svg'] },
      { name: 'Google Antigravity', icons: ['/skills/google-antigravity.svg'] },
    ],
  },
]
