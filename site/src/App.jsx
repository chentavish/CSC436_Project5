import { useEffect, useState } from 'react';
import { getApplications, addApplication, updateApplication, deleteApplication } from './api.js';
import AddApplicationForm from './components/AddApplicationForm.jsx';
import ApplicationList from './components/ApplicationList.jsx';

export default function App() {
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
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

  async function handleAdd(application) {
    const saved = await addApplication(application);
    setApplications((current) => [saved, ...current]);
  }

  async function handleStatusChange(id, newStatus) {
    setNotice('');
    try {
      const updated = await updateApplication(id, { status: newStatus });
      setApplications((current) => current.map((a) => (a.id === id ? updated : a)));
    } catch (err) {
      setNotice(`Could not update it: ${err.message}`);
    }
  }

  async function handleDelete(id) {
    setNotice('');
    try {
      await deleteApplication(id);
      setApplications((current) => current.filter((a) => a.id !== id));
    } catch (err) {
      setNotice(`Could not delete it: ${err.message}`);
    }
  }

  return (
    <main className="page">
      <h1>Job Application Tracker</h1>
      <AddApplicationForm onAdd={handleAdd} />
      {notice && <p className="error">{notice}</p>}
      {status === 'loading' && <p>Loading...</p>}
      {status === 'error' && <p className="error">{error}</p>}
      {status === 'ready' && (
        <ApplicationList
          applications={applications}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      )}
    </main>
  );
}
