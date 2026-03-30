import { GitBranch, Link } from 'lucide-react';

export const TERMINAL_DATA = {
  profile: {
    name: 'Rabiul Akand',
    title: 'Full-Stack Software Engineer',
    identityLabel: 'My Identity'
  },
  socials: [
    {
      id: 'github',
      href: 'https://github.com/rabiul7772',
      icon: GitBranch,
      colorClass: 'hover:bg-blue-600'
    },
    {
      id: 'linkedin',
      href: 'https://www.linkedin.com/in/rabiul-akand/',
      icon: Link,
      colorClass: 'hover:bg-gray-700'
    }
  ],
  skills: [
    'Next.Js',
    'React.js',
    'TypeScript',
    'Node.js',
    'Express.js',
    'PostgreSQL',
    'Supabase',
    'MongoDB'
  ],
  projects: [
    {
      title: 'AI Invoicer',
      desc: 'AI Invoice Management System | React.js, TypeScript, Express.js, Stripe, MongoDB'
    },
    {
      title: 'UniSphere',
      desc: ' University Management System | React.js, TypeScript, Node.js, Express.js, PostgreSQL'
    },
    {
      title: 'Wild Oasis',
      desc: ' Customer-Facing Cabin Booking App | Next.js, Supabase, Tailwind CSS, NextAuth.js'
    },
    {
      title: 'Wild Oasis Admin',
      desc: 'Hotel Management Admin Dashboard | React, Supabase, Styled Components, Recharts'
    }
  ],
  cvPath: '/Md. Rabiul_Akand_CV_Full_Stack_Software_Engineer.pdf'
};

export const CREATIVE_CV_TEXT = `> Initializing Full-Stack Software Engineer Profile...
> Loading core skills: Next.Js, React.js, TypeScript, Node.js, Express.js, PostgreSQL, Supabase, MongoDB...
> Vision: Creating AI-driven interfaces that feel like magic.
> Status: Ready for new challenges.
`;
