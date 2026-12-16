import { useState } from 'react';
import { STATUSES } from '../api.js';

export default function ApplicationList({ items, onStatus, onEdit, onDelete }) {
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);

  if (items.length === 0) return <p>No applications here yet.</p>;

  function startEdit(item) {
    setEditingId(item._id);
    setDraft({
      company: item.company,
      role: item.role,
      deadline: item.deadline ? item.deadline.slice(0, 10) : '',
      notes: item.notes ?? '',
    });
  }

  function bind(name) {
    return {
      name,
      value: draft[name],
      onChange: (e) => setDraft({ ...draft, [name]: e.target.value }),
    };
  }

  async function saveEdit(e) {
    e.preventDefault();
    setSaving(true);
    const saved = await onEdit(editingId, {
      ...draft,
      deadline: draft.deadline || null,
    });
    setSaving(false);
    if (saved) {
      setEditingId(null);
      setDraft(null);
    }
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item._id}>
          {editingId === item._id ? (
            <form className="edit-form" onSubmit={saveEdit}>
              <input {...bind('company')} required maxLength={100} placeholder="Company" />
              <input {...bind('role')} required maxLength={100} placeholder="Role" />
              <label>Deadline <input {...bind('deadline')} type="date" /></label>
              <input {...bind('notes')} maxLength={500} placeholder="Notes (optional)" />
              <button disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
              <button type="button" onClick={() => { setEditingId(null); setDraft(null); }}>
                Cancel
              </button>
            </form>
          ) : (
            <>
              <div>
                <strong>{item.company}</strong> · {item.role}
                {item.deadline && <small>Deadline: {item.deadline.slice(0, 10)}</small>}
                {item.notes && <small>{item.notes}</small>}
              </div>
              <select
                aria-label={`Status for ${item.company}`}
                value={item.status}
                onChange={(e) => onStatus(item._id, e.target.value)}
              >
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
              <button type="button" onClick={() => startEdit(item)}>Edit</button>
              <button type="button" onClick={() => window.confirm(`Delete ${item.company}?`) && onDelete(item._id)}>
                Delete
              </button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
