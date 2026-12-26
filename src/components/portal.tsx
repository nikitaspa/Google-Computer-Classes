'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronRight, LogOut, Plus, Search, Menu, Download } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { Row, useWorkspace } from '@/lib/workspace';
import { titleCase, articles, courses } from '@/lib/catalog';
import { Brand } from './public-shell';
type Role = 'admin' | 'faculty' | 'student';
const statuses: Record<string, string[]> = {
  attendance: ['Present', 'Absent', 'Late'],
  fees: ['Due', 'Paid', 'Overdue'],
  certificates: ['Issued', 'Revoked'],
  admissions: ['New', 'Approved', 'Rejected'],
  enquiries: ['New', 'Contacted', 'Closed'],
  submissions: ['Submitted', 'Reviewed', 'Needs revision'],
  assignments: ['Open', 'Closed'],
  exams: ['Open', 'Closed'],
  projects: ['Submitted', 'Reviewed', 'Published'],
  announcements: ['Published', 'Draft'],
  events: ['Upcoming', 'Completed'],
  blog: ['Draft', 'Published'],
};
const labels: Record<string, string[]> = {
  attendance: ['Student', 'Class and date'],
  fees: ['Student', 'Amount and instalment'],
  certificates: ['Certificate number', 'Student and course'],
  students: ['Student name', 'Course and batch'],
  batches: ['Batch name', 'Course and schedule'],
  faculty: ['Tutor or speciality', 'Subjects'],
  exams: ['Exam title', 'Question'],
  profile: ['Display name', 'Course and batch'],
  settings: ['Setting', 'Value'],
  assignments: ['Assignment', 'Instructions'],
  courses: ['Course name', 'Description'],
};
function Summary({ role, report = false }: { role: Role; report?: boolean }) {
  const { data } = useWorkspace();
  const keys =
    role === 'admin'
      ? ['enquiries', 'admissions', 'students', 'batches', 'fees', 'certificates']
      : role === 'faculty'
        ? ['batches', 'students', 'assignments', 'submissions']
        : ['courses', 'assignments', 'exams', 'certificates'];
  const metrics = keys.map((k) => ({
    key: k,
    count: k === 'courses' ? Number(Boolean(data.profile[0]?.detail)) : data[k]?.length || 0,
  }));
  return (
    <>
      <div className="heading">
        <h2>
          {report
            ? 'Activity summary'
            : role === 'student'
              ? data.profile[0]?.name || 'Study overview'
              : 'Overview'}
        </h2>
        {report && (
          <a
            className="btn small"
            download="overview.csv"
            href={
              'data:text/csv;charset=utf-8,' +
              encodeURIComponent(
                ['Module,Records', ...metrics.map((m) => m.key + ',' + m.count)].join('\n'),
              )
            }
          >
            <Download />
            Export CSV
          </a>
        )}
      </div>
      <div className="grid three">
        {metrics.map(({ key, count }) => (
          <Link key={key} className="card" href={'/' + role + '/' + key}>
            <ArrowRight className="corner" />
            <span>{titleCase(key)}</span>
            <h2>{count}</h2>
          </Link>
        ))}
      </div>
      {data.announcements.some((a) => a.status === 'Published') && <h3>Latest announcements</h3>}
      {data.announcements
        .filter((a) => a.status === 'Published')
        .map((r) => (
          <article key={r.id} className="card">
            <strong>{r.name}</strong>
            <p>{r.detail}</p>
          </article>
        ))}
    </>
  );
}
function Learning({ section }: { section: string }) {
  const { data, save } = useWorkspace(),
    [open, toggle] = useState('');
  const student = data.profile[0];
  if (!student && section !== 'materials')
    return (
      <Link className="btn" href="/register">
        Choose a course
      </Link>
    );
  const course = courses.find((c) => student.detail.split(' · ')[0].trim() === c.title);
  const record = data.courses.find((r) => r.id === course?.title && r.status === 'Active');
  if (section === 'courses' && (!course || !record))
    return (
      <Link className="link" href="/courses">
        Browse available courses <ArrowRight />
      </Link>
    );
  if (section === 'courses' && course && record)
    return (
      <article className="card">
        <h2>{record.name}</h2>
        <p>{record.detail}</p>
        <Link className="link" href="/student/materials">
          Study materials <ArrowRight />
        </Link>
        <Link className="link" href={'/courses/' + course.slug}>
          Course outline <ArrowRight />
        </Link>
      </article>
    );
  if (section === 'materials')
    return (
      <div className="stack">
        {articles.map((a) => (
          <Link key={a.slug} className="card" href={'/blog/' + a.slug}>
            {a.title} →
          </Link>
        ))}
      </div>
    );
  const work = data.submissions || [],
    completed = data.assignments.filter((a) => work.some((w) => w.id === a.id)).length;
  if (section === 'progress')
    return (
      <div className="card">
        <h3>Assignments submitted</h3>
        <progress value={completed} max={data.assignments.length || 1} />
        <p>
          {completed} of {data.assignments.length} complete
        </p>
        <Link className="link" href="/student/assignments">
          Continue assignments <ArrowRight />
        </Link>
      </div>
    );
  return (
    <div className="stack">
      {!data[section].length && <p>No activities available.</p>}
      {data[section].map((a) => {
        const submission = work.find((w) => w.id === a.id);
        return (
          <article className="card" key={a.id}>
            <strong>{a.name}</strong>
            <p>{a.detail}</p>
            {submission && (
              <p className="pre">
                {submission.status} · {submission.detail}
              </p>
            )}
            {a.status === 'Closed' ? (
              <p>Closed</p>
            ) : open === a.id ? (
              <form
                className="stack"
                onSubmit={(e) => {
                  e.preventDefault();
                  const detail = String(new FormData(e.currentTarget).get('answer')).trim();
                  if (!detail) return;
                  save('submissions', [
                    { id: a.id, name: a.name + ' · ' + student.name, detail, status: 'Submitted' },
                    ...work.filter((w) => w.id !== a.id),
                  ]);
                  toggle('');
                }}
              >
                <label>
                  Your answer or project link
                  <textarea required name="answer" defaultValue={submission?.detail} />
                </label>
                <button className="btn">Save answer locally</button>
              </form>
            ) : (
              <button className="link" onClick={() => toggle(a.id)}>
                {submission ? 'Revise answer' : 'Start activity'} <ArrowRight />
              </button>
            )}
          </article>
        );
      })}
    </div>
  );
}
function RecordsPanel({ role, section }: { role: Role; section: string }) {
  const { data, save } = useWorkspace();
  const [query, filter] = useState(''),
    [editing, edit] = useState<Row | null>(null),
    [deleting, remove] = useState(''),
    [message, notify] = useState('');
  const single = ['profile', 'settings'].includes(section),
    allowed = role !== 'student' || ['profile', 'projects'].includes(section);
  const rows = data[section] || [],
    options = statuses[section] || ['Active', 'Archived'];
  const visible = rows.filter(
    (r) =>
      (role !== 'student' || r.status !== 'Draft') &&
      (r.name + ' ' + r.detail + ' ' + r.status).toLowerCase().includes(query.toLowerCase().trim()),
  );
  const [first, second] = labels[section] || ['Title', 'Details'];
  function commit(list: Row[]) {
    save(section, list);
    edit(null);
    remove('');
    filter('');
    notify('Saved on this device.');
  }
  return (
    <div className="stack">
      {!single && (
        <div className="heading">
          <label className="search">
            <Search />
            <input
              type="search"
              aria-label="Search records"
              value={query}
              onChange={(e) => filter(e.target.value)}
              placeholder="Search records"
            />
          </label>
          {allowed && section !== 'submissions' && (
            <button
              className="btn small"
              onClick={() => {
                edit({ id: '', name: '', detail: '', status: options[0] });
                notify('');
              }}
            >
              <Plus />
              Add record
            </button>
          )}
        </div>
      )}
      {section === 'attendance' && (
        <strong>
          {rows.filter((r) => r.status === 'Present').length} present out of {rows.length} entries
        </strong>
      )}
      {section === 'profile' && !rows.length && (
        <Link href="/register" className="btn">
          Set up study profile
        </Link>
      )}
      {section === 'settings' && <p>Change the institute name displayed in this browser.</p>}
      {editing && (
        <form
          className="card stack"
          onSubmit={(e) => {
            e.preventDefault();
            const item = { ...editing, name: editing.name.trim(), detail: editing.detail.trim() };
            if (section === 'gallery' && !item.id && !item.image)
              return notify('Choose an image first.');
            if (!item.name || !item.detail) return notify('Fill in both fields.');
            if (
              section === 'certificates' &&
              (!/^[a-z0-9-]+$/i.test(item.name) ||
                rows.some((r) => r.id !== item.id && r.name.toLowerCase() === item.name.toLowerCase()))
            )
              return notify('Use a unique certificate number with letters, digits and hyphens.');
            commit(
              item.id
                ? rows.map((r) => (r.id === item.id ? item : r))
                : [{ ...item, id: crypto.randomUUID() }, ...rows],
            );
          }}
        >
          <label>
            {first}
            <input
              required
              readOnly={section === 'settings'}
              value={editing.name}
              onChange={(e) => edit({ ...editing, name: e.target.value })}
            />
          </label>
          <label>
            {second}
            <textarea
              required
              value={editing.detail}
              onChange={(e) => edit({ ...editing, detail: e.target.value })}
            />
          </label>
          {section === 'gallery' && (
            <label>
              Gallery image (JPEG, PNG or WebP up to 500 KB)
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  if (
                    !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) ||
                    file.size > 500000
                  ) {
                    e.target.value = '';
                    notify('Choose a supported image under 500 KB.');
                    return;
                  }
                  const reader = new FileReader();
                  reader.onload = () => {
                    edit((current) =>
                      current && current.id === editing.id
                        ? { ...current, image: String(reader.result) }
                        : current,
                    );
                    notify('Image ready.');
                  };
                  reader.readAsDataURL(file);
                }}
              />
            </label>
          )}
          {!single && role !== 'student' && (
            <label>
              Status
              <select
                value={editing.status}
                onChange={(e) => edit({ ...editing, status: e.target.value })}
              >
                {Array.from(new Set([...options, editing.status])).map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          )}
          <div className="actions">
            <button className="btn small">Save</button>
            <button type="button" onClick={() => edit(null)}>
              Cancel
            </button>
          </div>
        </form>
      )}
      {message && <span role="status">{message}</span>}
      {!visible.length && <p>No matching records.</p>}
      {visible.map((r) => (
        <article className="card record" key={r.id}>
          <div>
            <strong>{r.name}</strong>
            <p className="pre">{r.detail}</p>
          </div>
          <div className="actions">
            {!single && <span className="pill">{r.status}</span>}
            {section === 'certificates' && (
              <Link href={'/verify-certificate/' + encodeURIComponent(r.name)}>Verify</Link>
            )}
            {allowed && (
              <>
                <button
                  className="link"
                  onClick={() => {
                    edit(r);
                    notify('');
                    window.scrollTo(0, 0);
                  }}
                >
                  Edit
                </button>
                {!single &&
                  (deleting === r.id ? (
                    <>
                      <button
                        className="danger"
                        onClick={() => commit(rows.filter((item) => item.id !== r.id))}
                      >
                        Confirm delete
                      </button>
                      <button onClick={() => remove('')}>Cancel</button>
                    </>
                  ) : (
                    <button onClick={() => remove(r.id)}>Delete</button>
                  ))}
              </>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
export function Portal({ role, section }: { role: Role; section: string }) {
  const [menu, toggle] = useState(false),
    { ready, data } = useWorkspace();
  return (
    <div className="portal">
      <aside className={menu ? 'show' : ''}>
        <Brand />
        {Object.entries(ROUTES[role]).map(([k, url]) => {
          const name = k === 'dashboard' ? k : url.split('/').pop()!;
          return (
            <Link href={url} key={url} aria-current={section === name ? 'page' : undefined}>
              {titleCase(name)}
              <ChevronRight size={16} />
            </Link>
          );
        })}
      </aside>
      <div className="workspace">
        <div className="heading">
          <button className="hamb" aria-label="Toggle sidebar" onClick={() => toggle(!menu)}>
            <Menu />
          </button>
          <strong>{titleCase(role)} portal</strong>
          <Link href="/login" className="link">
            <LogOut />
            Workspaces
          </Link>
        </div>
        <p className="notice">
          {data.settings[0].detail} · Private to this browser, with no sign-in or sync. Anyone using this
          browser can view changes. Keep personal and financial information out of these tools.
        </p>
        <h1>{titleCase(section)}</h1>
        {!ready ? (
          <p>Loading…</p>
        ) : section === 'dashboard' || section === 'reports' ? (
          <Summary role={role} report={section === 'reports'} />
        ) : role === 'student' &&
          ['courses', 'progress', 'materials', 'assignments', 'exams'].includes(section) ? (
          <Learning section={section} />
        ) : (
          <RecordsPanel role={role} section={section} />
        )}
      </div>
    </div>
  );
}
