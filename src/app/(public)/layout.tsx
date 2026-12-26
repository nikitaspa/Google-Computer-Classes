'use client';
import { usePathname } from 'next/navigation';
import { PublicShell } from '@/components/public-shell';
export default function Layout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return /^\/(admin|student)(\/|$)|^\/faculty\//.test(path) ? (
    children
  ) : (
    <PublicShell>{children}</PublicShell>
  );
}
