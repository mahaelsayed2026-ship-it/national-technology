const API_URL = import.meta.env.VITE_API_URL;

export const getToken = () => {
  try { return localStorage.getItem('admin_token'); } catch { return null; }
};

export const setToken = (token) => {
  try {
    if (token) localStorage.setItem('admin_token', token);
    else localStorage.removeItem('admin_token');
  } catch { /* ignore */ }
};

export async function apiFetch(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { Accept: 'application/json' };
  if (auth && getToken()) headers.Authorization = `Bearer ${getToken()}`;

  const isForm = body instanceof FormData;
  if (body && !isForm) headers['Content-Type'] = 'application/json';

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || 'حصل خطأ');
    err.status = res.status;
    err.errors = data.errors;
    throw err;
  }
  return data;
}