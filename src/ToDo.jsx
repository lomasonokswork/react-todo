import { useState } from 'react';
import { burst } from './fx.js';
import { blip } from './sound.js';

function ToDo({ id, task, completed, onToggle, onDelete, onEdit }) {
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState(task);

    const toggle = (e) => {
        if (!completed) {
            const rect = e.target.getBoundingClientRect();
            const color = getComputedStyle(e.target).getPropertyValue('--accent').trim() || '#00f0ff';
            burst(rect.left + rect.width / 2, rect.top + rect.height / 2, color);
            blip(document.querySelectorAll('.todo input:checked').length);
        }
        onToggle(id);
    };

    function handleSave(event) {
        event.preventDefault();
        if (draft.trim() === '') return;
        onEdit(id, draft.trim());
        setEditing(false);
    }

    function handleCancel() {
        setDraft(task);
        setEditing(false);
    }

    if (editing) {
        return (
            <article className="todo-row">
                <form className="edit-form" onSubmit={handleSave}>
                    <input value={draft} onChange={(event) => setDraft(event.target.value)} autoFocus />
                    <button type="submit" title="Saglabāt">💾</button>
                    <button type="button" onClick={handleCancel} title="Atcelt">↩️</button>
                </form>
            </article>
        );
    }

    return (
        <article className="todo-row">
            <label className="todo">
                <input
                    type="checkbox"
                    checked={completed}
                    onChange={toggle}
                />
                {task}
            </label>
            <button className="icon-btn" onClick={() => setEditing(true)} title="Rediģēt">✏️</button>
            <button className="icon-btn" onClick={() => onDelete(id)} title="Dzēst">❌</button>
        </article>
    );
}

export default ToDo;
