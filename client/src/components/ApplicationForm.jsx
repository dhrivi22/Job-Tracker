import { useState } from 'react';

const EMPTY = { company: '', role: '', deadline: '', notes: '' };

export default function ApplicationForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const bind = (name) => ({
    name,
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  });

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    const saved = await onAdd({ ...form, deadline: form.deadline || undefined });
    if (saved) setForm(EMPTY); // keep the input if saving failed
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input {...bind('company')} placeholder="Company" required maxLength={100} />
      <input {...bind('role')} placeholder="Role" required maxLength={100} />
      <label>Deadline <input {...bind('deadline')} type="date" /></label>
      <input {...bind('notes')} placeholder="Notes (optional)" maxLength={500} />
      <button disabled={saving}>{saving ? 'Saving…' : 'Add application'}</button>
    </form>
  );
}
