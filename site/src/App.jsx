import { useEffect, useState } from 'react';
import { getApplications } from './api.js';

export default function App() {
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    getApplications()
      .then((data) => {
        setApplications(data);
        setStatus('ready');
      })
      .catch((err) => {
        setError(err.message);
        setStatus('error');
      });
  }, []);

  return (
    <main className="page">
      <h1>Job Application Tracker</h1>
      {status === 'loading' && <p>Loading...</p>}
      {status === 'error' && <p className="error">{error}</p>}
      {status === 'ready' && (
        <ul>
          {applications.map((application) => (
            <li key={application.id}>
              <strong>{application.company}</strong>, {application.role} ({application.status})
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}