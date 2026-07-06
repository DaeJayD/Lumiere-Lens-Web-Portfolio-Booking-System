import { Pencil } from 'lucide-react';
import { useState } from 'react';

function EditableInfoCard({ project }) {
  const [draft, setDraft] = useState({
    client: project.client,
    date: project.date,
    info: project.info
  });

  const updateDraft = (field, value) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  return (
    <aside className="editable-card" aria-label={`${project.title} editable information`}>
      <div className="editable-card__head">
        <span>{project.category}</span>
        <Pencil size={16} aria-hidden="true" />
      </div>
      <label>
        Client
        <input value={draft.client} onChange={(event) => updateDraft('client', event.target.value)} />
      </label>
      <label>
        Date
        <input value={draft.date} onChange={(event) => updateDraft('date', event.target.value)} />
      </label>
      <label>
        Notes
        <textarea value={draft.info} onChange={(event) => updateDraft('info', event.target.value)} />
      </label>
    </aside>
  );
}

export default EditableInfoCard;
