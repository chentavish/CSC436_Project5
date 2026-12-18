import { supabase } from './supabase.js';

const raw = import.meta.env.VITE_API_URL;
export const API_URL = raw ? raw.trim().replace(/\/+$/, '') : null;

async function request(path, options = {}) {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  const headers = { ...options.headers };
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, { ...options, headers });
  } catch {
    throw new Error('Could not reach the API');
  }
  if (response.status === 204) return null;
  const body = await response.json();
  if (!response.ok) {
    const details = body.problems ? `: ${body.problems.join(', ')}` : '';
    throw new Error(`${body.error ?? `Request failed with status ${response.status}`}${details}`);
  }
  return body;
}

export const getApplications = () => request('/api/applications');

export const addApplication = (application) =>
  request('/api/applications', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(application),
  });

export const updateApplication = (id, changes) =>
  request(`/api/applications/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes),
  });

export const deleteApplication = (id) => request(`/api/applications/${id}`, { method: 'DELETE' });