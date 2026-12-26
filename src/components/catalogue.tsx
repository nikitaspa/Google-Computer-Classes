'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Account, ChangePassword, Verify, Enquiry } from './forms';
import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Search,
  Star,
  UserRound,
  ArrowLeft,
} from 'lucide-react';
import { courses, articles, pages, courseGroups, featuredSlugs } from '@/lib/catalog';
import { APP } from '@/constants/app';
import { useCourses, usePosts } from '@/lib/workspace';
type Course = (typeof courses)[number];
export function CourseCount() {
  const list = useCourses();
  return <>{list.length}</>;
}
function CourseOptions() {
  const courses = useCourses();
  return (
    <>
      {courseGroups.map((g) => (
        <optgroup key={g} label={g}>
          {courses
            .filter((c) => c.category === g)
            .map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.title}
              </option>
            ))}
        </optgroup>
      ))}
    </>
  );
}
function Cards({ items, compact = false }: { items: Course[]; compact?: boolean }) {
  return (
    <div className={'grid ' + (compact ? 'four' : 'three')}>
      {items.map(({ title, slug, summary, icon: Icon, color, bg }) => (
        <Link className="card course" key={slug} href={'/courses/' + slug}>
          <span className="tile" style={{ color, background: bg }}>
            <Icon size={29} />
          </span>
          <ArrowUpRight className="corner" />
          <h3>{title}</h3>
          <p>{summary}</p>
          <span className="go">
            View course <ArrowRight size={16} />
          </span>
        </Link>
      ))}
    </div>
  );
}
export function CourseGrid({ limit }: { limit?: number }) {
  const courses = useCourses();
  const [query, setQuery] = useState(''),
    [category, setCategory] = useState(''),
    [count, show] = useState(limit);
  const matching = courses.filter(
    (c) =>
      (!category || c.category === category) &&
      [c.title, c.summary, ...c.lessons].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  );
  const items = category
    ? matching
    : [
        ...featuredSlugs.flatMap((slug) => matching.filter((c) => c.slug === slug)),
        ...matching.filter((c) => !featuredSlugs.includes(c.slug)),
      ];
  return (
    <>
      <div className="filters">
        <div className="switches" role="group" aria-label="Course categories">
          {['', ...courseGroups].map((group, i) => (
            <button
              type="button"
              aria-pressed={category === group}
              key={group}
              onClick={() => {
                setCategory(group);
                show(limit);
              }}
            >
              {['All', 'Traditional computer', 'Professional IT'][i]}{' '}
              <span>{group ? courses.filter((c) => c.category === group).length : courses.length}</span>
            </button>
          ))}
        </div>
        {!limit && (
          <label className="search">
            <Search />
            <input
              type="search"
              placeholder="Search courses or topics"
              aria-label="Search courses"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        )}
      </div>
      {limit ? (
        <>
          <Cards items={items.slice(0, count)} compact />
          {count && count < items.length ? (
            <button className="more-courses" onClick={() => show(count + limit)}>
              Show more courses
            </button>
          ) : null}
        </>
      ) : (
        courseGroups.map((g) => {
          const list = matching.filter((c) => c.category === g);
          return (
            list.length > 0 && (
              <section className="course-group" key={g}>
                <h2>
                  {g} <span className="pill">{list.length}</span>
                </h2>
                <Cards items={list} />
              </section>
            )
          );
        })
      )}
      {!matching.length && (
        <p role="status">
          No matching courses.{' '}
          <button
            className="link"
            onClick={() => {
              setQuery('');
              setCategory('');
            }}
          >
            Clear filters
          </button>
        </p>
      )}
    </>
  );
}
export function Invite() {
  return (
    <div className="wrap invite">
      <div>
        <h2>Talk to the centre</h2>
        <p>Ask about fees, course duration and upcoming batches.</p>
      </div>
      <Link className="btn" href="/admissions">
        Enquire now <ArrowRight />
      </Link>
    </div>
  );
}
export function Visit() {
  return (
    <div className="grid two visit">
      <a href={APP.maps}>
        <Image
          src="/kandhway-complex.jpg"
          width={1200}
          height={900}
          sizes="(max-width:740px) 89vw, 540px"
          className="rounded"
          alt="Google Computer Classes sign inside Kandhway Complex"
        />
      </a>
      <div>
        <div className="kicker">Visit the centre</div>
        <h2>Google Computer Classes</h2>
        <p>{APP.address}</p>
        <div className="stack">
          <a className="link" href={APP.call}>
            <Phone />
            {APP.phone}
          </a>
          <a href={APP.profile}>
            <MapPin />
            See opening hours and reviews on Google <ArrowUpRight />
          </a>
          <a href={APP.instagram}>
            <Instagram />
            @google_computer_koderma
          </a>
          <a href={APP.directions} className="btn small">
            <Navigation />
            Get directions
          </a>
        </div>
      </div>
    </div>
  );
}
export function Guides() {
  const posts = usePosts('blog');
  const guides = posts?.map((p) => ({ title: p.name, slug: p.slug, tag: 'Read guide' })) || articles;
  return (
    <div className="grid three">
      {guides.map((a) => (
        <Link className="card" key={a.slug} href={'/blog/' + a.slug}>
          <BookOpen />
          <h3>{a.title}</h3>
          <p>{a.tag} →</p>
        </Link>
      ))}
    </div>
  );
}
function Contact({ admission = false }: { admission?: boolean }) {
  const courses = useCourses();
  const [selected, choose] = useState(''),
    [message, write] = useState('Please share the fees, course duration and next batch timings.');
  useEffect(() => {
    choose(new URLSearchParams(location.search).get('course') || '');
  }, []);
  const course = courses.find((c) => c.slug === selected);
  const body = [
    'Hello Google Computer Classes,',
    course ? 'I’m interested in ' + course.title + '.' : 'I’d like help choosing a course.',
    message.trim(),
  ]
    .filter(Boolean)
    .join('\n');
  return (
    <div className="grid two">
      <div>
        <h2>Speak to the centre</h2>
        <p>Submit the form to the centre, call us, or send a WhatsApp message.</p>
        <div className="stack">
          <a className="link" href={APP.call}>
            <Phone />
            {APP.phone}
          </a>
          <a href={APP.directions}>
            <MapPin />
            {APP.address}
          </a>
          <a href={APP.profile}>
            View opening hours on Google <ArrowUpRight />
          </a>
        </div>
      </div>
      <div className="card stack">
        <label>
          Course
          <select value={selected} onChange={(e) => choose(e.target.value)}>
            <option value="">Help me choose</option>
            <CourseOptions />
          </select>
        </label>
        <label>
          Your question
          <textarea maxLength={900} rows={4} value={message} onChange={(e) => write(e.target.value)} />
        </label>
        <Enquiry key={selected} admission={admission} courseId={course?.id} message={message} />
        {courses.length > 0 && !courses[0].id && (
          <p>Connecting to the course catalogue. You can also contact the centre on WhatsApp.</p>
        )}
        <a
          className="btn outline"
          href={APP.whatsapp + '?text=' + encodeURIComponent(body)}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle />
          Continue to WhatsApp
        </a>
        <p>You can review the message before you send it in WhatsApp.</p>
      </div>
    </div>
  );
}
function CourseDetail({ course: c }: { course: Course }) {
  const courses = useCourses();
  const java = c.slug === 'full-stack-java';
  return (
    <>
      <div className="grid two">
        <div>
          <h2>{java ? 'Course highlights' : 'Topics to explore'}</h2>
          <div className="stack">
            {c.lessons.map((l) => (
              <p key={l}>
                <CheckCircle2 />
                {l}
              </p>
            ))}
          </div>
          {java && (
            <p>
              <a className="inline" href={APP.profile}>
                From the centre’s Google update, 2 August 2026
              </a>
            </p>
          )}
        </div>
        <article className="card practice">
          <div className="kicker">Practice project</div>
          <p>{c.project}</p>
          <hr />
          <strong>Interested in this course?</strong>
          <p>Get the current syllabus, fees, duration and schedule from the centre.</p>
          <Link className="btn small" href={'/admissions?course=' + c.slug}>
            Enquire about this course <ArrowRight />
          </Link>
        </article>
      </div>
      <div className="related">
        <h2>Explore more courses</h2>
        <Cards
          items={courses
            .filter((other) => other.category === c.category && other.slug !== c.slug)
            .slice(0, 3)}
        />
      </div>
    </>
  );
}
function Directors() {
  return (
    <div className="grid two">
      {[
        ['Vikash Kumar', 'Software Developer'],
        ['Deepak Kumar', 'Software Engineer'],
      ].map(([name, role]) => (
        <article key={name} className="card">
          <UserRound />
          <h3>{name}</h3>
          <p>Director · {role}</p>
        </article>
      ))}
    </div>
  );
}
function Content({ section, slug }: { section: string; slug?: string }) {
  const courses = useCourses();
  const published = usePosts(section === 'faculty' ? 'instructors' : section);
  const course = courses.find((c) => c.slug === slug);
  if (section === 'courses')
    return course ? (
      <CourseDetail course={course} />
    ) : slug ? (
      <Link className="link" href="/courses">
        Browse available courses
      </Link>
    ) : (
      <CourseGrid />
    );
  if (section === 'contact' || section === 'admissions')
    return <Contact admission={section === 'admissions'} />;
  if (section === 'register' || section === 'login') return <Account signup={section === 'register'} />;
  if (section === 'reset-password') return <ChangePassword />;
  if (section === 'forgot-password')
    return (
      <div className="card narrow">
        <p>Contact the centre to confirm your identity and request a password reset.</p>
        <a className="link" href={APP.call}>
          {APP.phone}
        </a>
      </div>
    );
  if (section === 'verify-certificate') return <Verify number={slug} />;
  if (section === 'about')
    return (
      <>
        <Visit />
        <div className="related">
          <h2>Our directors</h2>
          <Directors />
        </div>
      </>
    );
  if (section === 'faculty')
    return (
      <>
        <h2>Our directors</h2>
        <Directors />
      </>
    );
  if (section === 'gallery') return <Visit />;
  if (section === 'blog') {
    const post = published?.find((a) => a.slug === slug);
    const a = post
      ? { tag: 'Learning guide', text: post.detail.split('\n\n') }
      : published
        ? null
        : articles.find((a) => a.slug === slug);
    return a ? (
      <article className="reading">
        <div className="kicker">{a.tag}</div>
        {a.text.map((t) => (
          <p key={t}>{t}</p>
        ))}
        <Link className="link" href="/blog">
          <ArrowLeft />
          All guides
        </Link>
      </article>
    ) : (
      <Guides />
    );
  }
  if (section === 'projects')
    return (
      <>
        <p>Choose a practice exercise and open its course to explore the skills involved.</p>
        <div className="grid three">
          {courses.map((c) => (
            <Link key={c.slug} className="card" href={'/courses/' + c.slug}>
              <c.icon />
              <h3>{c.title}</h3>
              <p>{c.project}</p>
            </Link>
          ))}
        </div>
      </>
    );
  if (section === 'testimonials')
    return (
      <div className="card narrow stack">
        <h2>
          <Star fill="#ffbc30" color="#ffbc30" /> {APP.rating} / 5 on Google Maps
        </h2>
        <p>
          Rating checked on {APP.ratingDate}. Read the latest reviews and leave feedback on the centre’s
          Google Business Profile.
        </p>
        <a className="btn" href={APP.profile}>
          Read Google reviews <ArrowUpRight />
        </a>
      </div>
    );
  if (section === 'events' && !slug)
    return (
      <div className="reading">
        <Link className="card" href="/events/java-full-stack">
          <div className="kicker">2 August 2026</div>
          <h2>Full Stack Java Development</h2>
          <p>Explore the centre’s announcement about Java, frontend development and project work.</p>
          <span className="link">
            Read update <ArrowRight />
          </span>
        </Link>
      </div>
    );
  if (section === 'events')
    return (
      <article className="card reading">
        <div className="kicker">2 August 2026 · Course update</div>
        <h2>Full Stack Java Development</h2>
        <p>
          The centre’s Java course announcement covers React, Spring Boot, MySQL, live projects and
          interview preparation. Ask the centre for the next intake.
        </p>
        <p>
          Topics include core and advanced Java, Hibernate, REST APIs, HTML, CSS, JavaScript, Git,
          GitHub, Maven, JUnit and an introduction to generative AI. The centre also lists placement
          assistance.
        </p>
        <Link className="link" href="/courses/full-stack-java">
          Explore the course <ArrowRight />
        </Link>
        <a className="link" href={APP.profile}>
          Latest updates on Google <ArrowUpRight />
        </a>
      </article>
    );
  return <Contact />;
}
export function PublicPage({ section, slug }: { section: string; slug?: string }) {
  const courses = useCourses();
  const posts = usePosts(section === 'faculty' ? 'instructors' : section);
  const post = posts?.find((p) => p.slug === slug);
  const item = (section === 'courses' ? courses : section === 'blog' ? articles : []).find(
    (c) => c.slug === slug,
  );
  return (
    <>
      <section className="soft">
        <div className="wrap intro">
          {item ? (
            <Link className="link" href={'/' + section}>
              <ArrowLeft />
              {pages[section]}
            </Link>
          ) : (
            <div className="kicker">{APP.name}</div>
          )}
          <h1>{post?.name || item?.title || pages[section]}</h1>
          {item && 'summary' in item && <p>{item.summary}</p>}
          {section === 'courses' && !item && (
            <p>Compare {courses.length} courses in computer applications, programming, design and IT.</p>
          )}
        </div>
      </section>
      <div className="wrap block">
        {section !== 'blog' && !slug && !!posts?.length && (
          <div className="grid three tw-mb-8">
            {posts.map((p) => (
              <article key={p.id} className="card">
                {p.image && (
                  <Image
                    width={520}
                    height={320}
                    unoptimized
                    className="rounded"
                    src={p.image}
                    alt={p.name}
                  />
                )}
                <h3>{p.name}</h3>
                <p className="pre">{p.detail}</p>
              </article>
            ))}
          </div>
        )}
        <Content section={section} slug={slug} />
      </div>
      {['about', 'courses', 'faculty', 'projects', 'testimonials', 'gallery', 'blog', 'events'].includes(
        section,
      ) && <Invite />}
    </>
  );
}
