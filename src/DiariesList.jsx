import { useEffect, useState } from 'react';
import Diary from './Diary.jsx';

const today = () => new Date().toISOString().slice(0, 10);

const defaultDiaries = [
    {
        id: 1,
        title: "Pirmā diena ar React",
        body: "Uztaisīju savu pirmo komponenti. Izrādās, JSX ir tikai JavaScript.",
        date: "2026-11-22",
    },
    {
        id: 2,
        title: "Props atklāšana",
        body: "Sapratu, ka props ir kā HTML atribūti, tikai komponentēm.",
        date: "2026-11-23",
    },
    {
        id: 3,
        title: "map un key",
        body: "Vairs nav jāraksta katrs ToDo ar roku. Katram elementam vajag unikālu key.",
        date: "2026-11-24",
    },
];

function getLocalDiaries() {
    const stored = localStorage.getItem("diaries");
    return stored ? JSON.parse(stored) : defaultDiaries;
}

function DiariesList() {
    const [diaries, setDiaries] = useState(getLocalDiaries);

    useEffect(() => {
        localStorage.setItem("diaries", JSON.stringify(diaries));
    }, [diaries]);

    const [newTitle, setNewTitle] = useState("");
    const [newBody, setNewBody] = useState("");
    const [newDate, setNewDate] = useState(today());

    function handleAdd(event) {
        event.preventDefault();
        if (newTitle.trim() === "" || newBody.trim() === "") return;

        const newDiary = {
            id: crypto.randomUUID(),
            title: newTitle.trim(),
            body: newBody.trim(),
            date: newDate,
        };
        setDiaries([...diaries, newDiary]);
        setNewTitle("");
        setNewBody("");
        setNewDate(today());
    }

    function handleDelete(id) {
        setDiaries((prevDiaries) => prevDiaries.filter((diary) => diary.id !== id));
    }

    function handleEdit(id, changes) {
        setDiaries((prevDiaries) =>
            prevDiaries.map((diary) => (diary.id === id ? { ...diary, ...changes } : diary))
        );
    }

    return (
        <section className="panel">
            <h2 className="glitch" data-text="Dienasgrāmata">Dienasgrāmata</h2>

            <form className="add-form diary-form" onSubmit={handleAdd}>
                <label>
                    Virsraksts
                    <input value={newTitle} onChange={(event) => setNewTitle(event.target.value)} />
                </label>
                <label>
                    Datums
                    <input type="date" value={newDate} onChange={(event) => setNewDate(event.target.value)} />
                </label>
                <label className="wide">
                    Ieraksts
                    <textarea value={newBody} onChange={(event) => setNewBody(event.target.value)} rows={3} />
                </label>
                <button type="submit">Pievienot ierakstu</button>
            </form>

            <div className="diary-list">
                {diaries.map((diary) => {
                    return <Diary key={diary.id} {...diary} onDelete={handleDelete} onEdit={handleEdit} />;
                })}
            </div>
        </section>
    );
}

export default DiariesList;
