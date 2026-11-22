// ---------------------------------------------------------------------------
// PLACEHOLDER CONTENT — edit this file to make the site yours.
// Every section of the page reads from here.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Your Name',
  role: 'Frontend Developer',
  location: 'Your City, Country',
  availability: 'Available for new opportunities',
  headline: 'I build clean, thoughtful interfaces that feel effortless to use.',
  intro:
    'I turn ideas into fast, accessible web experiences — with an eye for detail and a bias toward simplicity.',
  about: [
    "I'm a frontend developer who cares about the small details: a crisp type scale, a button that responds instantly, and layouts that work on every screen. My focus is building interfaces that are both beautiful and genuinely usable.",
    "I work comfortably across the stack, but my happy place is the space between design and code — translating visual ideas into responsive, performant React components.",
    "Outside of work, you'll usually find me exploring new tools, sketching UI ideas, or refining my workflow.",
  ],
  stats: [
    { value: '3+', label: 'Years building for the web' },
    { value: '15+', label: 'Projects shipped' },
    { value: '∞', label: 'Cups of coffee' },
  ],
  email: 'hello@example.com',
  github: 'https://github.com/your-username',
  linkedin: 'https://www.linkedin.com/in/your-profile',
  resume: '#',
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const projects = [
  {
    number: '01',
    title: 'Project One',
    category: 'Web Application',
    description:
      'A responsive dashboard that helps teams track their goals in real time. Built with reusable components, clear data visualisation, and a focus on speed.',
    tags: ['React', 'TypeScript', 'CSS'],
    image: '/projects/project-1.svg',
    link: 'https://example.com',
  },
  {
    number: '02',
    title: 'Project Two',
    category: 'E-commerce Experience',
    description:
      'A modern storefront designed around a smooth browsing experience — from considered product cards to a streamlined checkout flow.',
    tags: ['Next.js', 'Tailwind CSS', 'Stripe'],
    image: '/projects/project-2.svg',
    link: 'https://example.com',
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
]

export const skillGroups = [
  {
    title: 'Frontend',
    skills: ['HTML & CSS', 'JavaScript', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    title: 'Craft',
    skills: ['Responsive design', 'Accessibility', 'UI animation', 'Design systems', 'Performance'],
  },
  {
    title: 'Tools',
    skills: ['Git & GitHub', 'Figma', 'Vite', 'npm', 'VS Code', 'Testing'],
  },
]
