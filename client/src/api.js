export const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

async function request(path = '', options = {}) {
  const res = await fetch(`/api/applications${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error ?? 'Cannot reach the server');
  return data;
}

export const api = {
  list: () => request(),
  create: (body) => request('', { method: 'POST', body: JSON.stringify(body) }),
  update: (id, body) => request(`/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  remove: (id) => request(`/${id}`, { method: 'DELETE' }),
};
