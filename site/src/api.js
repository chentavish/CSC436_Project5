const raw = import.meta.env.VITE_API_URL;
export const API_URL = raw ? raw.trim().replace(/\/+$/, '') : null;

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, options);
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
