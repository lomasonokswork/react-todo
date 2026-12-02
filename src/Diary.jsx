import { useState } from 'react';

function Diary({ id, title, body, date, onDelete, onEdit }) {
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState({ title, body, date });

    // 3D tilt that follows the mouse
    const tilt = (e) => {
        if (editing) return;
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        card.style.setProperty('--ry', `${(x - 0.5) * 22}deg`);
        card.style.setProperty('--rx', `${(0.5 - y) * 22}deg`);
        card.style.setProperty('--gx', `${x * 100}%`);
        card.style.setProperty('--gy', `${y * 100}%`);
    };

    const reset = (e) => {
        e.currentTarget.style.setProperty('--rx', '0deg');
        e.currentTarget.style.setProperty('--ry', '0deg');
    };

    function startEdit(e) {
        reset({ currentTarget: e.currentTarget.closest('.diary') });
        setDraft({ title, body, date });
        setEditing(true);
    }

    function handleSave(event) {
        event.preventDefault();
        if (draft.title.trim() === '' || draft.body.trim() === '') return;
        onEdit(id, { ...draft, title: draft.title.trim(), body: draft.body.trim() });
        setEditing(false);
    }

    const change = (field) => (event) => setDraft({ ...draft, [field]: event.target.value });

    if (editing) {
        return (
            <article className="diary">
                <form className="diary-edit" onSubmit={handleSave}>
                    <input type="date" value={draft.date} onChange={change('date')} />
                    <input value={draft.title} onChange={change('title')} autoFocus />
                    <textarea value={draft.body} onChange={change('body')} rows={4} />
                    <div className="diary-actions">
                        <button type="submit" className="icon-btn" title="Saglabāt">💾</button>
                        <button type="button" className="icon-btn" onClick={() => setEditing(false)} title="Atcelt">↩️</button>
                    </div>
                </form>
            </article>
        );
    }

    return (
        <article className="diary" onPointerMove={tilt} onPointerLeave={reset}>
            <time className="diary-date" dateTime={date}>{date}</time>
            <h3 className="diary-title">{title}</h3>
            <p className="diary-body">{body}</p>
            <div className="diary-actions">
                <button className="icon-btn" onClick={startEdit} title="Rediģēt">✏️</button>
                <button className="icon-btn" onClick={() => onDelete(id)} title="Dzēst">❌</button>
            </div>
        </article>
    );
}

export default Diary;
