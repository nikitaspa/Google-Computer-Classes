import { notFound, redirect } from 'next/navigation';
import { ROUTES } from '@/constants/routes';
import { courses, articles, titleCase } from '@/lib/catalog';
import { PublicPage } from '@/components/catalogue';
import { Portal } from '@/components/portal';
type Props = { params: { section: string; slug: string } };
function detail(section: string, slug: string) {
  return (section === 'courses' ? courses : section === 'blog' ? articles : []).find(
    (x) => x.slug === slug,
  );
}
export function generateMetadata({ params: { section, slug } }: Props) {
  const item = detail(section, slug);
  if (section === 'events' && slug === 'java-full-stack')
    return { title: 'Java course announcement | August 2026' };
  if (!item)
    return {
      title: section === 'verify-certificate' ? 'Certificate enquiries' : titleCase(slug),
      robots: { index: false },
    };
  return { title: item.title, description: 'summary' in item ? item.summary : item.text[0] };
}
export default function Page({ params: { section, slug } }: Props) {
  if (section === 'courses' && slug === 'web-development') redirect('/courses');
  if (section === 'courses' && slug === 'soft-skills') redirect('/blog/portfolio');
  if (section === 'events' && ['open-lab', 'excel-workshop'].includes(slug)) redirect('/events');
  if (section === 'admin' || section === 'faculty' || section === 'student') {
    if (!Object.values<string>(ROUTES[section]).includes('/' + section + '/' + slug)) notFound();
    return <Portal role={section} section={slug} key={section + slug} />;
  }
  if (section === 'events' && slug === 'java-full-stack')
    return <PublicPage section={section} slug={slug} />;
  if (section !== 'verify-certificate' && !detail(section, slug)) notFound();
  return <PublicPage key={slug} section={section} slug={slug} />;
}
