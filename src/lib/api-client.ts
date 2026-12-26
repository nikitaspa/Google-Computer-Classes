export class RequestError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}
export async function request<T>(path: string, method = 'GET', data?: unknown): Promise<T> {
  const headers = new Headers({ Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' });
  if (method !== 'GET') {
    const csrf = await fetch('/sanctum/csrf-cookie', {
      credentials: 'same-origin',
      headers,
      cache: 'no-store',
    });
    if (!csrf.ok) throw new Error('Could not connect to the centre. Please try again.');
    const token = document.cookie
      .split('; ')
      .find((v) => v.startsWith('XSRF-TOKEN='))
      ?.slice(11);
    if (!token) throw new Error('Allow cookies to continue.');
    headers.set('X-XSRF-TOKEN', decodeURIComponent(token));
    if (!(data instanceof FormData)) headers.set('Content-Type', 'application/json');
  }
  const response = await fetch('/api/v1' + path, {
    method,
    headers,
    credentials: 'same-origin',
    cache: 'no-store',
    body: data instanceof FormData ? data : JSON.stringify(data),
  });
  if (response.status === 204) return undefined as T;
  const json = await response.json().catch(() => null);
  if (!response.ok || !json)
    throw new RequestError(
      response.status >= 500
        ? 'The centre service is unavailable. Please try again.'
        : json?.message || 'Request failed.',
      response.status,
    );
  return Object.hasOwn(json, 'data') ? json.data : json;
}
