import { courses } from '@/lib/catalog';
export type NavItem = {
  label: string;
  href: string;
};

export const navigationItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Courses', href: '/courses' },
  { label: 'Projects', href: '/projects' },
  { label: 'Faculty', href: '/faculty' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Blog', href: '/blog' },
  { label: 'Events', href: '/events' },
  { label: 'Contact', href: '/contact' },
];

export const quickLinks: NavItem[] = [
  { label: 'About', href: '/about' },
  { label: 'Courses', href: '/courses' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Faculty', href: '/faculty' },
  { label: 'Contact', href: '/contact' },
];

export const courseLinks: NavItem[] = courses.map((c) => ({
  label: c.title,
  href: '/courses/' + c.slug,
}));
