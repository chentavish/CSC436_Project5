import { STATUSES } from '../statuses.js';

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function ApplicationList({ applications, onStatusChange, onDelete }) {
  if (applications.length === 0)
    return <p className="empty">No applications yet. Add one above.</p>;

  return (
    <>
      <ul className="summary">
        <li>
          {applications.length} {applications.length === 1 ? 'application' : 'applications'}
        </li>
        {STATUSES.map((s) => (
          <li key={s} data-status={s}>
            {applications.filter((a) => a.status === s).length} {s}
          </li>
        ))}
      </ul>

      <ul className="cards">
        {applications.map((application) => (
          <li key={application.id} className="card" data-status={application.status}>
            <div>
              <h3>{application.company}</h3>
              <p className="meta">
                {application.role} · applied {formatDate(application.applied_on)}
              </p>
            </div>
            <div className="actions">
              <select
                value={application.status}
                onChange={(e) => onStatusChange(application.id, e.target.value)}
                aria-label={`Status for ${application.company}`}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <button className="ghost danger" onClick={() => onDelete(application.id)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
