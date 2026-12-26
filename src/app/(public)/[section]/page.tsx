import { notFound } from 'next/navigation';
import { pages, titleCase } from '@/lib/catalog';
import { PublicPage } from '@/components/catalogue';
import { Portal } from '@/components/portal';
type Props = { params: { section: string } };
export function generateMetadata({ params: { section } }: Props) {
  const local = ['login', 'register', 'forgot-password', 'reset-password', 'admin', 'student'].includes(
    section,
  );
  return {
    title: Object.hasOwn(pages, section) ? pages[section] : titleCase(section),
    robots: local ? { index: false } : undefined,
  };
}
export default function Page({ params: { section } }: Props) {
  if (section === 'admin' || section === 'student') return <Portal role={section} section="dashboard" />;
  if (!Object.hasOwn(pages, section)) notFound();
  return <PublicPage key={section} section={section} />;
}
