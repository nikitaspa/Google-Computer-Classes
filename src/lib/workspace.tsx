'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { courses, articles } from './catalog';
export type Row = { id: string; name: string; detail: string; status: string; image?: string };
export type Records = Record<string, Row[]>;
const row = (name: string, detail: string, status = 'Active'): Row => ({
  id: name,
  name,
  detail,
  status,
});
const initial: Records = {
  profile: [],
  students: [],
  faculty: [],
  assignments: [],
  exams: [],
  fees: [],
  attendance: [],
  projects: [],
  certificates: [],
  batches: [],
  gallery: [],
  announcements: [],
  courses: courses.map((c) => row(c.title, c.summary)),
  blog: articles.map((a) => row(a.title, a.text.join('\n\n'), 'Published')),
  settings: [row('Display name', 'Google Computer Classes')],
};
type State = { data: Records; save: (key: string, rows: Row[]) => void; ready: boolean };
const Context = createContext<State | null>(null);
export function useWorkspace() {
  return useContext(Context)!;
}
// Keep the old demonstration snapshot isolated. Never import synthetic records.
const key = 'gcc.local-workspace.v2';
export function Workspace({ children }: { children: React.ReactNode }) {
  const [data, set] = useState(initial),
    [ready, start] = useState(false),
    [error, warn] = useState(false);
  useEffect(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored) set({ ...initial, ...JSON.parse(stored) });
    } catch {
      warn(true);
    }
    start(true);
  }, []);
  function save(k: string, rows: Row[]) {
    const updated = { ...data, [k]: rows };
    set(updated);
    try {
      localStorage.setItem(key, JSON.stringify(updated));
    } catch {
      warn(true);
    }
  }
  return (
    <Context.Provider value={{ data, save, ready }}>
      {error && <div role="alert">Browser storage unavailable. Changes may be lost on refresh.</div>}
      {children}
    </Context.Provider>
  );
}
