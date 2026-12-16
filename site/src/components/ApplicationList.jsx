import { STATUSES } from '../statuses.js';

export default function ApplicationList({ applications, onStatusChange, onDelete }) {
  if (applications.length === 0)
    return <p className="empty">No applications yet. Add one above.</p>;

  return (
    <ul className="cards">
      {applications.map((application) => (
        <li key={application.id} className="card">
          <div>
            <h3>{application.company}</h3>
            <p className="meta">
              {application.role} · applied {application.applied_on}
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
            <button className="ghost" onClick={() => onDelete(application.id)}>
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
