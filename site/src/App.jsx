import { useEffect, useState } from 'react';
import { supabase } from './supabase.js';
import { getApplications, addApplication, updateApplication, deleteApplication } from './api.js';
import AuthBox from './components/AuthBox.jsx';
import AddApplicationForm from './components/AddApplicationForm.jsx';
import ApplicationList from './components/ApplicationList.jsx';

export default function App() {
  const [session, setSession] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setCheckingSession(false);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const userId = session?.user.id;

  useEffect(() => {
    if (!userId) return;
    getApplications()
      .then((data) => {
        setApplications(data);
        setStatus('ready');
      })
      .catch((err) => {
        setError(err.message);
        setStatus('error');
      });
  }, [userId]);

  async function handleLogOut() {
    await supabase.auth.signOut();
    setApplications([]);
    setStatus('loading');
  }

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

  if (checkingSession) {
    return (
      <main className="page">
        <p>Loading...</p>
      </main>
    );
  }

  return (
    <main className="page">
      <header className={session ? 'top' : 'top center'}>
        <h1>Job Application Tracker</h1>
        {session && (
          <div className="who">
            <span>Logged in as {session.user.email}</span>
            <button className="ghost" onClick={handleLogOut}>
              Log out
            </button>
          </div>
        )}
      </header>

      {!session && <AuthBox />}

      {session && (
        <>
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
        </>
      )}
    </main>
  );
}
