import '@fontsource-variable/plus-jakarta-sans';
import './globals.css';
import type { Metadata } from 'next';
import { Workspace } from '@/lib/workspace';
export const metadata: Metadata = {
  title: {
    default: 'Google Computer Classes | Jhumri Telaiya',
    template: '%s | Google Computer Classes',
  },
  description:
    'Explore practical computer, accounting and design classes in Jhumri Telaiya, Koderma. Compare courses and ask about fees and batch timings.',
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Workspace>{children}</Workspace>
      </body>
    </html>
  );
}
