import { useState } from 'react';
import { supabase } from '../supabase.js';

export default function AuthBox() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function logIn(event) {
    event.preventDefault();
    setMessage('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setMessage(error.message);
  }

  async function signUp() {
    setMessage('');
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) setMessage(error.message);
  }

  return (
    <form className="auth-box" onSubmit={logIn}>
      <h2>Log in to see your applications</h2>
      <p className="muted">
        Keep track of every job you apply to. Your list is private to your account.
      </p>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        aria-label="Email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password (at least 6 characters)"
        aria-label="Password"
      />
      <div className="actions">
        <button type="submit">Log in</button>
        <button type="button" className="ghost" onClick={signUp}>
          Sign up
        </button>
      </div>
      {message && <p className="error">{message}</p>}
    </form>
  );
}
