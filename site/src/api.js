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
  if (!response.ok) throw new Error(body.error ?? `Request failed with status ${response.status}`);
  return body;
}

export const getApplications = () => request('/api/applications');