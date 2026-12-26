'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  Instagram,
  Phone,
  MapPin,
  ArrowUpRight,
  MessageCircle,
} from 'lucide-react';
import { APP } from '@/constants/app';
import { pages } from '@/lib/catalog';
export function Brand() {
  return (
    <Link className="brand" href="/">
      <Image
        src="/google-computer-classes.png"
        width={2149}
        height={732}
        sizes="(max-width:740px) 40vw,164px"
        alt={APP.name}
        priority
      />
    </Link>
  );
}
const extra = ['blog', 'projects', 'events', 'faculty', 'gallery', 'testimonials', 'verify-certificate'];
export function PublicShell({ children }: { children: React.ReactNode }) {
  const path = usePathname(),
    [menu, setMenu] = useState(false),
    [more, setMore] = useState(false);
  function close() {
    setMenu(false);
    setMore(false);
  }
  useEffect(close, [path]);
  function nav(s: string) {
    return (
      <Link
        key={s}
        href={'/' + s}
        onClick={close}
        aria-current={path.split('/')[1] === s ? 'page' : undefined}
      >
        {pages[s] || 'Home'}
      </Link>
    );
  }
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === 'Escape') close();
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) close();
        }}
      >
        <div className="wrap bar">
          <Brand />
          <nav className={menu ? 'open' : ''} aria-label="Primary">
            {nav('')}
            {nav('courses')}
            {nav('about')}
            <div className="more">
              <button aria-expanded={more} onClick={() => setMore(!more)}>
                Resources <ChevronDown size={15} />
              </button>
              {more && <div className="popover">{extra.map(nav)}</div>}
            </div>
            {nav('contact')}
            {nav('login')}
            <a className="login" href={APP.call}>
              <Phone size={17} /> Call us
            </a>
          </nav>
          <Link className="btn small" href="/admissions" onClick={close}>
            Enquire now <ArrowUpRight size={17} />
          </Link>
          <button
            className="hamb"
            aria-label="Toggle menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>{children}</main>
      <footer>
        <div className="wrap foot">
          <div>
            <Brand />
            <p>Computer and IT courses in Jhumri Telaiya, Koderma.</p>
            <a href={APP.instagram}>
              <Instagram />
              Instagram
            </a>
            <a href={APP.whatsapp}>
              <MessageCircle />
              WhatsApp
            </a>
          </div>
          <div>
            <strong>Explore</strong>
            {['courses', 'about', 'admissions', 'contact', 'faculty', 'gallery'].map(nav)}
          </div>
          <div>
            <strong>Resources</strong>
            {extra.filter((s) => !['faculty', 'gallery'].includes(s)).map(nav)}
            <Link href="/login">Portal sign in</Link>
          </div>
          <div>
            <strong>Visit the centre</strong>
            <a href={APP.directions}>
              <MapPin />
              {APP.address}
            </a>
            <a href={APP.call}>
              <Phone />
              {APP.phone}
            </a>
            <a href={APP.profile}>
              Google Business Profile <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="wrap copyright">
          © {new Date().getFullYear()} {APP.name}
        </div>
      </footer>
    </>
  );
}
