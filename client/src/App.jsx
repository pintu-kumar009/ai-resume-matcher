import { useEffect, useState } from 'react';
import Auth from './Auth.jsx';

const List = ({ title, items }) => items.length > 0 && (
  <section><h3>{title}</h3><ul>{items.map((i) => <li key={i.id ?? i}>{i.text ?? i}</li>)}</ul></section>
);

function Matcher({ user, onLogout }) {
  const [resume, setResume] = useState('');
  const [job, setJob] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${user.token}` };

  async function loadHistory() {
    const res = await fetch('/api/history', { headers });
    if (res.status === 401) return onLogout();
    if (res.ok) setHistory(await res.json());
  }
  useEffect(() => { loadHistory().catch(() => {}); }, []);

  async function analyze(e) {
    e.preventDefault();
    setLoading(true); setError(''); setResult(null);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST', headers,
        body: JSON.stringify({ resume, job })
      });
      if (res.status === 401) return onLogout();
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
      loadHistory().catch(() => {});
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>AI Resume and Job Matcher</h1>
      <p>{user.email} <button type="button" className="link" onClick={onLogout}>Log out</button></p>
      <form onSubmit={analyze}>
        <label>Your resume<textarea value={resume} onChange={(e) => setResume(e.target.value)} required minLength={30} /></label>
        <label>Job description<textarea value={job} onChange={(e) => setJob(e.target.value)} required minLength={30} /></label>
        <button disabled={loading}>{loading ? 'Analyzing…' : 'Analyze match'}</button>
      </form>
      {error && <p role="alert">{error}</p>}
      {result && (
        <div>
          <h2>{result.score === null ? 'No known skills found' : `Match: ${result.score}/100`}</h2>
          <p>Method: {result.source === 'ai' ? 'AI analysis' : 'keyword matching (no AI)'}</p>
          <List title="Matched skills" items={result.matched} />
          <List title="Missing skills" items={result.missing} />
          <List title="Suggestions" items={result.suggestions} />
        </div>
      )}
      <List title="Recent checks" items={history.map((h) => ({ id: h._id, text: `${h.jobTitle}: ${h.score ?? 'no score'}` }))} />
    </main>
  );
}

export default function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
  });
  function save(next) {
    if (next) localStorage.setItem('user', JSON.stringify(next));
    else localStorage.removeItem('user');
    setUser(next);
  }
  return user ? <Matcher user={user} onLogout={() => save(null)} /> : <Auth onLogin={save} />;
}
