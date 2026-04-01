export interface Project {
  name: string;
  description: string;
  icon: string;
  iconColor: string; // Tailwind text color class
  tags: string[];
  github?: string;
  live?: string;
  status: 'active' | 'completed' | 'wip';
}

export const projects: Project[] = [
  {
    name: 'Gasperoid Blog',
    description: 'This very blog — a fast, static site built with Astro and Tailwind CSS. Features dark/light mode, Cusdis comments, category filtering, and RSS. Deployed on Vercel.',
    icon: '◆',
    iconColor: 'text-cyan-500 dark:text-cyan-400',
    tags: ['Astro', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    github: 'https://github.com/gasperoid/blog',
    live: 'https://gasperoid.com',
    status: 'active',
  },
  {
    name: 'Dev CLI Toolkit',
    description: 'A collection of Go CLI tools for everyday developer workflows: git helpers, environment switchers, and Docker shortcuts wrapped into one fast binary.',
    icon: '⬡',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    tags: ['Go', 'CLI', 'Open Source'],
    github: 'https://github.com/gasperoid/dev-cli',
    status: 'wip',
  },
  {
    name: 'Home Lab Dashboard',
    description: 'A self-hosted monitoring dashboard for my home lab — tracks server stats, uptime, power consumption, and running containers across multiple Raspberry Pi nodes.',
    icon: '⬢',
    iconColor: 'text-violet-600 dark:text-violet-400',
    tags: ['Raspberry Pi', 'Docker', 'Grafana', 'Prometheus'],
    status: 'active',
  },
];
