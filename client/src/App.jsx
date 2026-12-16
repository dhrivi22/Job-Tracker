import { useEffect, useState } from 'react';
import { api, STATUSES } from './api.js';
import ApplicationForm from './components/ApplicationForm.jsx';
import ApplicationList from './components/ApplicationList.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Runs an API action, then reloads so the screen matches the database.
  async function run(action) {
    try {
      setError('');
      await action?.();
      setItems(await api.list());
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    run();
  }, []);

  const query = search.trim().toLowerCase();
  const visible = items.filter((item) => {
    const matchesStatus = filter === 'All' || item.status === filter;
    const matchesSearch =
      !query ||
      item.company.toLowerCase().includes(query) ||
      item.role.toLowerCase().includes(query);
    return matchesStatus && matchesSearch;
  });
  const count = (s) => (s === 'All' ? items.length : items.filter((i) => i.status === s).length);

  return (
    <main>
      <h1>Application Tracker</h1>
      <ApplicationForm onAdd={(data) => run(() => api.create(data))} />
      {error && <p className="error" role="alert">{error}</p>}
      <label className="search">
        Search
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search company or role"
        />
      </label>
      <nav>
        {['All', ...STATUSES].map((s) => (
          <button key={s} className={filter === s ? 'active' : ''} onClick={() => setFilter(s)}>
            {s} ({count(s)})
          </button>
        ))}
      </nav>
      {loading ? (
        <p>Loading…</p>
      ) : (
        <ApplicationList
          items={visible}
          onStatus={(id, status) => run(() => api.update(id, { status }))}
          onEdit={(id, data) => run(() => api.update(id, data))}
          onDelete={(id) => run(() => api.remove(id))}
        />
      )}
    </main>
  );
}
