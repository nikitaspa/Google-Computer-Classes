'use client';
import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { request, RequestError } from '@/lib/api-client';
import { useCourses } from '@/lib/workspace';
import { APP } from '@/constants/app';
const contact = z.object({
  name: z.string().trim().min(2).max(90),
  phone: z
    .string()
    .trim()
    .regex(/^(?:\+?91)?[6-9]\d{9}$/, 'Enter a valid mobile number.'),
  email: z.union([z.string().email(), z.literal('')]),
});
export function Enquiry({
  admission,
  courseId,
  message,
}: {
  admission: boolean;
  courseId?: number;
  message: string;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof contact>>({ resolver: zodResolver(contact) });
  const send = useMutation({
    mutationFn: (fields: z.infer<typeof contact>) =>
      request<{ id: number }>(admission ? '/admissions' : '/enquiries', 'POST', {
        ...fields,
        course_id: courseId || null,
        detail: message,
      }),
  });
  if (send.data)
    return (
      <p role="status" className="tw-text-emerald-800">
        Received. Your reference is #{send.data.id}.{' '}
        {admission && 'The centre will review your application.'}
      </p>
    );
  return (
    <form className="stack" onSubmit={handleSubmit((values) => send.mutate(values))}>
      <label>
        Full name
        <input {...register('name')} autoComplete="name" required />
      </label>
      <label>
        Mobile number
        <input type="tel" {...register('phone')} autoComplete="tel" required />
      </label>
      <label>
        Email (optional)
        <input type="email" {...register('email')} autoComplete="email" />
      </label>
      <p>Submit your contact details and question directly to the centre for follow-up.</p>
      {admission && !courseId && <small>Choose a course above to apply.</small>}
      <button
        className="btn disabled:tw-opacity-50"
        disabled={send.isPending || (admission && !courseId) || message.trim().length < 5}
      >
        {send.isPending ? 'Sending…' : admission ? 'Submit application' : 'Submit enquiry'}
      </button>
      <ErrorLine message={Object.values(errors)[0]?.message || send.error?.message} />
    </form>
  );
}
function ErrorLine({ message }: { message?: string }) {
  return message ? <div role="alert">{message}</div> : null;
}
const account = z.object({
  email: z.string().email(),
  password: z.string().min(12).max(72),
  name: z.string().optional(),
  course_id: z.string().optional(),
  password_confirmation: z.string().optional(),
});
export function Account({ signup = false }: { signup?: boolean }) {
  const router = useRouter(),
    client = useQueryClient(),
    courses = useCourses();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof account>>({ resolver: zodResolver(account) });
  const auth = useMutation({
    mutationFn: (fields: z.infer<typeof account>) =>
      request<{ role: string; message: string }>(
        signup ? '/auth/register' : '/auth/login',
        'POST',
        fields,
      ),
    onSuccess: (user) => {
      if (!signup) {
        client.clear();
        router.replace(user.role === 'faculty' ? '/faculty/dashboard' : '/' + user.role);
      }
    },
  });
  if (signup && auth.data)
    return (
      <article className="card narrow">
        <p>{auth.data.message}</p>
        <Link className="link" href="/login">
          Sign in
        </Link>
      </article>
    );
  return (
    <form className="card stack narrow" onSubmit={handleSubmit((values) => auth.mutate(values))}>
      {signup && (
        <>
          <label>
            Full name
            <input required {...register('name')} />
          </label>
          <label>
            Course
            <select required {...register('course_id')}>
              <option value="">Choose a course</option>
              {courses
                .filter((c) => c.id)
                .map((c) => (
                  <option value={c.id} key={c.id}>
                    {c.title}
                  </option>
                ))}
            </select>
          </label>
        </>
      )}
      <label>
        Email
        <input type="email" autoComplete="email" required {...register('email')} />
      </label>
      <label>
        Password
        <input
          type="password"
          minLength={12}
          maxLength={72}
          autoComplete={signup ? 'new-password' : 'current-password'}
          required
          {...register('password')}
        />
      </label>
      {signup && (
        <label>
          Confirm password
          <input
            type="password"
            autoComplete="new-password"
            required
            {...register('password_confirmation')}
          />
        </label>
      )}
      <ErrorLine message={Object.values(errors)[0]?.message || auth.error?.message} />
      <button disabled={auth.isPending} className="btn">
        {auth.isPending ? 'Please wait…' : signup ? 'Request student access' : 'Sign in'}
      </button>
      <Link href={signup ? '/login' : '/register'}>
        {signup ? 'Back to sign in' : 'Register as a student'}
      </Link>
      {!signup && <Link href="/forgot-password">Forgot password?</Link>}
    </form>
  );
}
export function ChangePassword() {
  const change = useMutation({
    mutationFn: (data: FormData) => request('/auth/password', 'PUT', Object.fromEntries(data)),
    onSuccess: () => location.replace('/login'),
  });
  return (
    <form
      className="card stack narrow"
      onSubmit={(e) => {
        e.preventDefault();
        change.mutate(new FormData(e.currentTarget));
      }}
    >
      <label>
        Current password
        <input type="password" required name="current_password" />
      </label>
      <label>
        New password
        <input type="password" required minLength={12} name="password" />
      </label>
      <label>
        Confirm new password
        <input type="password" required name="password_confirmation" />
      </label>
      <ErrorLine message={change.error?.message} />
      <button className="btn" disabled={change.isPending}>
        Change password and sign out
      </button>
    </form>
  );
}
export function Verify({ number }: { number?: string }) {
  const [value, set] = useState(number || ''),
    router = useRouter();
  const check = useQuery({
    queryKey: ['certificate', number],
    enabled: Boolean(number),
    staleTime: 0,
    gcTime: 0,
    queryFn: () =>
      request<{ recipient: string; course_name: string; created_at: string }>(
        '/verify-certificate/' + encodeURIComponent(number!),
      ),
  });
  return (
    <div className="card narrow stack">
      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault();
          if (value === number) check.refetch();
          else router.push('/verify-certificate/' + encodeURIComponent(value.trim()));
        }}
      >
        <label>
          Certificate number
          <input
            required
            pattern="[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}"
            value={value}
            onChange={(e) => set(e.target.value)}
            title="Enter the full 36-character certificate number."
          />
        </label>
        <button className="btn">Verify certificate</button>
      </form>
      {check.isFetching ? (
        <p>Checking…</p>
      ) : check.isError ? (
        <ErrorLine
          message={
            check.error instanceof RequestError && check.error.status === 404
              ? 'No issued certificate found.'
              : check.error.message
          }
        />
      ) : (
        check.data && (
          <div role="status">
            <strong>Verified · {check.data.recipient}</strong>
            <p>
              {check.data.course_name} · {check.data.created_at.slice(0, 10)}
            </p>
          </div>
        )
      )}
      <a className="link" href={APP.call}>
        Contact the centre
      </a>
    </div>
  );
}
