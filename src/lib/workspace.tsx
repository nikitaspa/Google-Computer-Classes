'use client';
import { useState } from 'react';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { request } from './api-client';
import { courses as base } from './catalog';
export function Workspace({ children }: { children: React.ReactNode }) {
  const [client] = useState(
    () => new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: 30000 } } }),
  );
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
export type ServerCourse = {
  id: number;
  slug: string;
  category: string;
  name: string;
  detail: string;
  lessons: string[];
  project: string;
};
export function useCourses() {
  const query = useQuery({ queryKey: ['courses'], queryFn: () => request<ServerCourse[]>('/courses') });
  return (
    query.data?.map((c) => ({
      ...(base.find((b) => b.slug === c.slug) ?? base[0]),
      ...c,
      title: c.name,
      summary: c.detail,
    })) ?? base.map((c) => ({ ...c, id: 0 }))
  );
}
export type Post = { id: number; name: string; detail: string; slug: string; image?: string };
export function usePosts(kind: string) {
  return useQuery({
    queryKey: ['content', kind],
    queryFn: () => request<Post[]>('/content/' + kind),
    enabled: ['blog', 'events', 'projects', 'testimonials', 'gallery', 'instructors'].includes(kind),
  }).data;
}
