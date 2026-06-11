const BASE_URL = (import.meta.env.VITE_API_URL as string) || 'http://localhost:7860';

export const API_BASE = BASE_URL.replace(/\/$/, '');

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    if (response.status === 429) {
      const retryAfter = response.headers.get('Retry-After');
      const error = new Error('rate_limit') as Error & { retryAfter?: number; status: number };
      error.retryAfter = retryAfter ? parseInt(retryAfter, 10) : undefined;
      error.status = 429;
      throw error;
    }
    const error = new Error(`HTTP ${response.status}`) as Error & { status: number };
    error.status = response.status;
    throw error;
  }

  return response.json() as Promise<T>;
}
