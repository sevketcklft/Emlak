/**
 * Authenticated fetch wrapper.
 * Automatically attaches the JWT token from localStorage
 * as a Bearer token in the Authorization header.
 * Also includes credentials: 'include' for cookie fallback.
 */
export async function authFetch(url: string, options: RequestInit = {}): Promise<Response> {
    const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null;

    const headers = new Headers(options.headers || {});
    if (token) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    const res = await fetch(url, {
        ...options,
        headers,
        credentials: 'include',
    });

    // Oturum süresi dolmuşsa veya geçersizse kullanıcıyı login sayfasına at
    if (res.status === 401 && typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
        if (!window.location.pathname.startsWith('/admin/login')) {
            window.location.href = '/admin/login';
        }
    }

    return res;
}
