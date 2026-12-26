'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { Search, ArrowRight, ChevronRight, LogOut, Menu, Plus } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { titleCase, courseGroups } from '@/lib/catalog';
import { request, RequestError } from '@/lib/api-client';
import { Brand } from './public-shell';
type Role = 'student' | 'admin' | 'faculty';
type Row = { id: number; [key: string]: string | number | string[] | null };
type Data = Record<string, Row[]>;
type Report = {
  students: number;
  received_paise: number;
  fees_paise: number;
  attendance: Record<string, number>;
  admission_status: Record<string, number>;
};
type WorkspaceData = {
  user: { name: string; email: string; role: Role; course_id: number };
  records: Data & { reports?: Report };
};
type Action = { url: string; method: string; data?: unknown };
const options: Record<string, string[]> = {
  students: ['Pending', 'Active', 'Disabled'],
  faculty: ['Active', 'Disabled'],
  courses: ['Active', 'Archived'],
  batches: ['Active', 'Archived'],
  assignments: ['Open', 'Closed'],
  exams: ['Open', 'Closed'],
  attendance: ['Present', 'Absent', 'Late'],
  submissions: ['Reviewed', 'Needs revision'],
  enquiries: ['New', 'Contacted', 'Closed'],
  admissions: ['New', 'Approved', 'Rejected'],
};
const fields: Record<string, string[]> = {
  students: ['name', 'course_id', 'status'],
  faculty: ['name', 'course_id', 'status'],
  courses: ['name', 'category', 'detail', 'lessons', 'project', 'status'],
  batches: ['name', 'course_id', 'detail', 'status'],
  attendance: ['student_id', 'batch_id', 'date', 'status'],
  fees: ['student_id', 'name', 'amount_paise', 'due_date'],
  payments: ['fee_id', 'amount_paise', 'method', 'reference'],
  certificates: ['student_id'],
  assignments: ['name', 'course_id', 'detail', 'status'],
  exams: ['name', 'course_id', 'detail', 'status'],
  submissions: ['score', 'feedback', 'status'],
  enquiries: ['notes', 'status'],
  admissions: ['notes', 'status'],
  settings: ['detail'],
  gallery: ['name', 'detail', 'image', 'status'],
};
const labels: Record<string, string> = {
  name: 'Name or title',
  course_id: 'Course',
  detail: 'Details',
  student_id: 'Student',
  batch_id: 'Batch',
  fee_id: 'Fee',
  amount_paise: 'Amount (₹)',
  due_date: 'Due date',
  lessons: 'Topics (one per line)',
  score: 'Score out of 100',
  image: 'Image (JPEG, PNG or WebP up to 2 MB)',
  reference: 'Receipt or transaction reference',
};
const related: Record<string, string> = {
  course_id: 'courses',
  student_id: 'students',
  batch_id: 'batches',
  fee_id: 'fees',
};
const money = (n: unknown) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(Number(n) / 100);
const heading = (row: Row) =>
  String(row.name || row.number || row.reference || row.date || '#' + row.id);
const entity = (records: Data, kind: string, id: Row[string]) =>
  records[kind]?.find((r) => r.id === Number(id));
const display = (r: Row) => String(r.name || r.email || r.id);
function Editor({
  row,
  section,
  role,
  records,
  submit,
  cancel,
  pending,
}: {
  row: Row;
  section: string;
  role: Role;
  records: Data;
  submit: (a: Action) => void;
  cancel: () => void;
  pending: boolean;
}) {
  const { register, handleSubmit } = useForm<Record<string, string | FileList>>();
  const list = [...(fields[section] || ['name', 'detail', 'status'])];
  if (!row.id && ['students', 'faculty'].includes(section)) list.push('email', 'password');
  const keys = list.filter(
    (k) => !(role === 'faculty' && k === 'course_id') && !(role === 'student' && k === 'status'),
  );
  return (
    <form
      className="stack card"
      onSubmit={handleSubmit((values) => {
        const data: Record<string, unknown> = { ...values };
        if (typeof values.lessons === 'string')
          data.lessons = values.lessons
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean);
        if (values.amount_paise) data.amount_paise = Math.round(Number(values.amount_paise) * 100);
        const url = ['payments', 'certificates'].includes(section)
          ? '/' + section
          : '/manage/' + section + (row.id ? '/' + row.id : '');
        if (section === 'gallery') {
          const form = new FormData();
          for (const k of keys) {
            const v = values[k];
            if (typeof v === 'string') form.append(k, v);
            else if (v?.[0]) form.append(k, v[0]);
          }
          if (row.id) form.append('_method', 'PATCH');
          submit({ url, method: 'POST', data: form });
        } else submit({ url, method: row.id ? 'PATCH' : 'POST', data });
      })}
    >
      {keys.map((k) => {
        const choices =
          k === 'status'
            ? options[section] || ['Draft', 'Published']
            : k === 'method'
              ? ['Cash', 'UPI', 'Bank', 'Card']
              : k === 'category'
                ? courseGroups
                : null;
        const value = Array.isArray(row[k]) ? row[k].join('\n') : String(row[k] ?? '');
        const required = !['notes', 'feedback', 'score'].includes(k);
        return (
          <label key={k}>
            {labels[k] || titleCase(k)}
            {related[k] ? (
              <select required defaultValue={value} {...register(k)}>
                <option value="">Select {labels[k]}</option>
                {records[related[k]]
                  ?.filter((r) => r.status === 'Active' || k === 'fee_id' || r.id === row[k])
                  .map((r) => (
                    <option value={r.id} key={r.id}>
                      #{r.id} · {display(r)}{' '}
                      {k === 'fee_id'
                        ? ' · ' +
                          (entity(records, 'students', r.student_id)?.name || '') +
                          ' · ' +
                          money(Number(r.amount_paise) - Number(r.paid_paise))
                        : ''}
                    </option>
                  ))}
              </select>
            ) : choices ? (
              <select defaultValue={value || choices[0]} {...register(k)}>
                {choices.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            ) : ['notes', 'detail', 'lessons', 'project', 'feedback'].includes(k) ? (
              <textarea required={required} defaultValue={value} {...register(k)} />
            ) : k === 'image' ? (
              <input
                type="file"
                required={!row.id}
                accept="image/jpeg,image/png,image/webp"
                {...register(k)}
              />
            ) : (
              <input
                required={required}
                defaultValue={k === 'amount_paise' && value ? Number(value) / 100 : value}
                type={
                  ['date', 'due_date'].includes(k)
                    ? 'date'
                    : ['score', 'amount_paise'].includes(k)
                      ? 'number'
                      : ['email', 'password'].includes(k)
                        ? k
                        : 'text'
                }
                min={k === 'score' ? 0 : 0.01}
                max={k === 'score' ? 100 : undefined}
                step={k === 'amount_paise' ? 0.01 : 1}
                minLength={k === 'password' ? 12 : undefined}
                {...register(k)}
              />
            )}
          </label>
        );
      })}
      <div className="actions">
        <button className="btn small" disabled={pending}>
          {section === 'certificates'
            ? 'Issue certificate'
            : section === 'payments'
              ? 'Record payment'
              : 'Save'}
        </button>
        <button type="button" onClick={cancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
function Summary({ info }: { info: WorkspaceData }) {
  const { user, records: r } = info;
  const keys =
    user.role === 'admin'
      ? ['enquiries', 'admissions', 'students', 'batches', 'fees', 'certificates']
      : user.role === 'faculty'
        ? ['batches', 'students', 'assignments', 'submissions']
        : ['courses', 'assignments', 'exams', 'certificates'];
  const report = r.reports;
  return (
    <div className="stack">
      <h2>Welcome, {user.name}</h2>
      {r.settings?.[0]?.detail && <p>{r.settings[0].detail}</p>}
      <div className="grid three">
        {keys.map((k) => (
          <Link key={k} className="card" href={'/' + user.role + '/' + k}>
            <ArrowRight className="corner" />
            {titleCase(k)}
            <h2>{r[k].length}</h2>
          </Link>
        ))}
      </div>
      {report && (
        <article className="card">
          <h3>Financial summary</h3>
          <p>
            Recorded payments {money(report.received_paise)} · Outstanding{' '}
            {money(report.fees_paise - report.received_paise)}
          </p>
          <p>Active students {report.students}</p>
          {Object.entries({ ...report.attendance, ...report.admission_status }).map(([k, v]) => (
            <p key={k}>
              {k} · {v}
            </p>
          ))}
          <a
            className="link"
            download="summary.csv"
            href={
              'data:text/csv;charset=utf-8,' +
              encodeURIComponent(['Metric,Count', ...keys.map((k) => k + ',' + r[k].length)].join('\n'))
            }
          >
            Download CSV
          </a>
        </article>
      )}
      {r.announcements
        .filter((a) => a.status === 'Published')
        .map((a) => (
          <article className="card" key={a.id}>
            <strong>{a.name}</strong>
            <p>{a.detail}</p>
          </article>
        ))}
    </div>
  );
}
function Panel({ info, section: k }: { info: WorkspaceData; section: string }) {
  const { records: r, user } = info,
    role = user.role,
    client = useQueryClient();
  const [editing, edit] = useState<Row | null>(null),
    [query, search] = useState('');
  const action = useMutation({
    mutationFn: ({ url, method, data }: Action) => request(url, method, data),
    onSuccess: async () => {
      edit(null);
      await client.invalidateQueries();
    },
  });
  const send = (a: Action) => action.mutate(a);
  if (k === 'dashboard' || k === 'reports') return <Summary info={info} />;
  if (k === 'profile')
    return (
      <div className="card">
        <h2>{user.name}</h2>
        <p>{user.email}</p>
        <p>{entity(r, 'courses', user.course_id)?.name}</p>
        <Link href="/reset-password" className="link">
          Change password
        </Link>
      </div>
    );
  if (k === 'progress') {
    const done = r.assignments.filter((a) => r.submissions.some((s) => s.activity_id === a.id)).length;
    return (
      <div className="card">
        <progress value={done} max={r.assignments.length || 1} />
        <p>
          {done} of {r.assignments.length} assignments submitted
        </p>
        <Link className="link" href="/student/assignments">
          View assignments
        </Link>
      </div>
    );
  }
  const canEdit =
    role === 'admin' ||
    (role === 'faculty' && ['assignments', 'attendance', 'exams', 'submissions'].includes(k)) ||
    (role === 'student' && k === 'projects');
  const add = canEdit && !['submissions', 'settings', 'admissions', 'enquiries'].includes(k);
  const remove =
    canEdit &&
    [
      'projects',
      'gallery',
      'testimonials',
      'blog',
      'events',
      'announcements',
      'materials',
      'instructors',
      'attendance',
      'assignments',
      'exams',
      'batches',
      'admissions',
      'enquiries',
    ].includes(k);
  const rows = r[k] || [];
  const filtered = rows.filter((row) => JSON.stringify(row).toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="stack">
      <div className="heading">
        <label className="search">
          <Search />
          <input
            type="search"
            aria-label="Search records"
            placeholder="Search records"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        {add && (
          <button
            className="btn small"
            onClick={() => {
              action.reset();
              edit({ id: 0 });
            }}
          >
            <Plus />
            {k === 'certificates'
              ? 'Issue certificate'
              : k === 'payments'
                ? 'Record payment'
                : 'Add record'}
          </button>
        )}
      </div>
      {editing && (
        <Editor
          key={editing.id}
          row={editing}
          section={k}
          records={r}
          role={role}
          submit={send}
          pending={action.isPending}
          cancel={() => edit(null)}
        />
      )}
      {action.isError && <p role="alert">{action.error.message}</p>}
      {action.isSuccess && <span role="status">Changes saved.</span>}
      {!filtered.length && <p>No matching records.</p>}
      {k === 'materials' && (
        <Link href="/blog" className="link">
          Browse learning guides
        </Link>
      )}
      {filtered.map((row) => {
        const student = entity(r, 'students', row.student_id);
        const activity = [...r.assignments, ...r.exams].find((a) => a.id === row.activity_id);
        const answer = r.submissions.find((s) => s.activity_id === row.id);
        return (
          <article className="card stack" key={row.id}>
            <div className="heading">
              <strong>
                #{row.id} · {activity?.name || heading(row)}
              </strong>
              {row.status && <span className="pill">{row.status}</span>}
            </div>
            {student && (
              <span>
                {student.name} · #{student.id}
              </span>
            )}
            {row.course_id && <span>{entity(r, 'courses', row.course_id)?.name}</span>}
            {row.batch_id && <span>{entity(r, 'batches', row.batch_id)?.name}</span>}
            {row.fee_id && (
              <span>
                Fee #{row.fee_id} · {entity(r, 'fees', row.fee_id)?.name}
              </span>
            )}
            {[
              'email',
              'phone',
              'detail',
              'notes',
              'recipient',
              'course_name',
              'feedback',
              'score',
              'due_date',
              'method',
              'created_at',
            ]
              .filter((f) => row[f] != null)
              .map((f) => (
                <p className="pre" key={f}>
                  {['detail', 'email', 'phone'].includes(f)
                    ? ''
                    : titleCase(f.replaceAll('_', ' ')) + ' · '}
                  {row[f]}
                </p>
              ))}
            {row.amount_paise && (
              <strong>
                {money(row.amount_paise)} {k === 'fees' ? ' · Paid ' + money(row.paid_paise) : ''}
              </strong>
            )}
            {role === 'student' && ['assignments', 'exams'].includes(k) && (
              <>
                {answer && (
                  <p>
                    {answer.status} · {answer.detail} {answer.feedback && ' · ' + answer.feedback}{' '}
                    {answer.score != null && ' · ' + answer.score + '/100'}
                  </p>
                )}
                {row.status === 'Open' && answer?.status !== 'Reviewed' && (
                  <form
                    className="stack"
                    onSubmit={(e) => {
                      e.preventDefault();
                      send({
                        url: '/activities/' + row.id + '/submissions',
                        method: 'POST',
                        data: { detail: new FormData(e.currentTarget).get('answer') },
                      });
                    }}
                  >
                    <label>
                      Your answer
                      <textarea name="answer" required defaultValue={String(answer?.detail || '')} />
                    </label>
                    <button className="btn small" disabled={action.isPending}>
                      Submit for review
                    </button>
                  </form>
                )}
              </>
            )}
            <div className="actions">
              {k === 'courses' && row.status === 'Active' && (
                <Link href={'/courses/' + row.slug}>Course outline</Link>
              )}
              {k === 'certificates' && row.status === 'Issued' && (
                <>
                  <Link href={'/verify-certificate/' + row.number}>Verify</Link>
                  <a href={'/api/v1/certificates/' + row.id + '/download'}>Download PDF</a>
                </>
              )}
              {k === 'certificates' && canEdit && row.status !== 'Revoked' && (
                <button
                  className="danger"
                  onClick={() => {
                    if (confirm('Revoke this certificate?'))
                      send({ url: '/certificates/' + row.id + '/revoke', method: 'POST' });
                  }}
                >
                  Revoke
                </button>
              )}
              {canEdit && !['payments', 'certificates'].includes(k) && (
                <button
                  className="link"
                  onClick={() => {
                    action.reset();
                    edit(row);
                    window.scrollTo(0, 0);
                  }}
                >
                  Edit
                </button>
              )}
              {remove && (
                <button
                  className="danger"
                  onClick={() => {
                    if (confirm('Delete this record?'))
                      send({ url: '/manage/' + k + '/' + row.id, method: 'DELETE' });
                  }}
                >
                  Delete
                </button>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
export function Portal({ role, section }: { role: Role; section: string }) {
  const [menu, toggle] = useState(false),
    client = useQueryClient();
  const q = useQuery({
    queryKey: ['workspace'],
    queryFn: () => request<WorkspaceData>('/workspace'),
    gcTime: 0,
    staleTime: 0,
    refetchInterval: section === 'certificates' ? 8000 : false,
  });
  const logout = useMutation({
    mutationFn: () => request('/auth/logout', 'POST'),
    onSuccess: () => {
      client.clear();
      location.replace('/login');
    },
  });
  const permitted = q.data?.user.role === role && !q.isError;
  return (
    <div className="portal">
      <aside className={menu ? 'show' : ''}>
        <Brand />
        {permitted &&
          Object.entries(ROUTES[role]).map(([key, url]) => (
            <Link
              key={url}
              href={url}
              aria-current={url.endsWith('/' + section) || key === section ? 'page' : undefined}
            >
              {titleCase(key === 'faculties' ? 'faculty' : key)}
              <ChevronRight size={16} />
            </Link>
          ))}
      </aside>
      <div className="workspace">
        <div className="heading">
          <button className="hamb" aria-label="Toggle sidebar" onClick={() => toggle(!menu)}>
            <Menu />
          </button>
          <strong>{titleCase(role)} portal</strong>
          {permitted && <Link href="/reset-password">Change password</Link>}
          {permitted && (
            <button className="link" onClick={() => logout.mutate()}>
              <LogOut />
              Sign out
            </button>
          )}
        </div>
        <h1>{titleCase(section)}</h1>
        {logout.error && <p role="alert">{logout.error.message}</p>}
        {q.isPending ? (
          <p>Loading…</p>
        ) : q.error ? (
          <article className="card">
            <p>{q.error.message}</p>
            {q.error instanceof RequestError && q.error.status === 401 ? (
              <Link className="btn" href="/login">
                Sign in
              </Link>
            ) : (
              <button className="link" onClick={() => q.refetch()}>
                Retry
              </button>
            )}
          </article>
        ) : !permitted ? (
          <Link
            className="link"
            href={q.data.user.role === 'faculty' ? '/faculty/dashboard' : '/' + q.data.user.role}
          >
            Go to your dashboard
          </Link>
        ) : (
          <Panel key={section} info={q.data} section={section} />
        )}
      </div>
    </div>
  );
}
