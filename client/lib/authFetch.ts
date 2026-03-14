/**
 * Authenticated fetch wrapper.
 * Automatically attaches the JWT token from localStorage
 * as a Bearer token in the Authorization header.
 * Also includes credentials: 'include' for cookie fallback.
 */
export function authFetch(url: string, options: RequestInit = {}): Promise<Response> {
    const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null;

    const headers = new Headers(options.headers || {});
    if (token) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    return fetch(url, {
        ...options,
        headers,
        credentials: 'include',
    });
}
