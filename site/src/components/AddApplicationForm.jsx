import { useState } from 'react';
import { STATUSES } from '../statuses.js';

export default function AddApplicationForm({ onAdd }) {
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState('applied');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      await onAdd({ company, role, status });
      setCompany('');
      setRole('');
      setStatus('applied');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        placeholder="Company"
        aria-label="Company"
      />
      <input
        value={role}
        onChange={(e) => setRole(e.target.value)}
        placeholder="Role"
        aria-label="Role"
      />
      <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status">
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <button type="submit" disabled={saving}>
        {saving ? 'Saving...' : 'Add'}
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
