export function buildQueryString(params: Record<string, string | number | boolean | undefined>) {
  const entries = Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== '');

  if (entries.length === 0) {
    return '';
  }

  const searchParams = new URLSearchParams();

  entries.forEach(([key, value]) => {
    searchParams.append(key, String(value));
  });

  return `?${searchParams.toString()}`;
}

export function normalizeString(value: string) {
  return value.trim();
}

export function getFormDataValue(formData: FormData, key: string) {
  return formData.get(key)?.toString() ?? '';
}
