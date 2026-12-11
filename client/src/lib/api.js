// عميل API بسيط يضيف رمز الدخول تلقائياً / Tiny fetch wrapper
const BASE = import.meta.env.VITE_API_URL || '';

export const getToken = () => localStorage.getItem('token');
export const setToken = (t) => (t ? localStorage.setItem('token', t) : localStorage.removeItem('token'));

async function request(method, url, body, isForm = false) {
  const headers = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body && !isForm) headers['Content-Type'] = 'application/json';
  const res = await fetch(`${BASE}/api${url}`, {
    method,
    headers,
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && token && !url.startsWith('/auth/login')) {
      setToken(null);
      window.dispatchEvent(new Event('auth:logout'));
    }
    throw Object.assign(new Error(data.message || res.statusText), { status: res.status });
  }
  return data;
}

export const api = {
  get: (u) => request('GET', u),
  post: (u, b) => request('POST', u, b),
  put: (u, b) => request('PUT', u, b),
  patch: (u, b) => request('PATCH', u, b),
  del: (u) => request('DELETE', u),
  upload: (file) => {
    const fd = new FormData();
    fd.append('file', file);
    return request('POST', '/upload', fd, true);
  },
};

export const assetUrl = (u) => (!u ? '' : /^https?:\/\//.test(u) ? u : `${BASE}${u}`);
