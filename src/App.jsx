import { useEffect, useState } from "react";
import "./App.css";
import ToDo from "./ToDo.jsx";
import DiariesList from "./DiariesList.jsx";
import Starfield from "./Starfield.jsx";
import Typewriter from "./Typewriter.jsx";
import { burst, confetti, firework } from "./fx.js";
import { startPartyMusic } from "./sound.js";

function getLocalTodos() {
  const stored = localStorage.getItem("todos");
  return stored ? JSON.parse(stored) : [];
}

const taglines = [
  "inicializē produktivitātes protokolu...",
  "turi peli nospiestu, lai ieslēgtu warp ātrumu",
  "izpildi visus uzdevumus. ieslēdz skaņu. 🔊",
];

function App() {
  const [todos, setTodos] = useState(getLocalTodos);

  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const allDone = todos.length > 0 && todos.every((todo) => todo.completed);

  function handleAdd(event) {
    event.preventDefault();
    if (newTask.trim() === "") return;

    const newTodo = {
      id: crypto.randomUUID(),
      task: newTask.trim(),
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setNewTask("");
  }

  function handleDelete(id) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }

  function handleToggle(id) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  function handleEdit(id, task) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? { ...todo, task } : todo)),
    );
  }

  useEffect(() => {
    console.log(todos);
  }, [todos]);

  // PARTY MODE: starts when every task is checked
  useEffect(() => {
    if (!allDone) return;

    const body = document.body;
    body.classList.add("party");

    // opening explosion
    burst(window.innerWidth / 2, window.innerHeight / 2, "random", 30, 3);
    confetti(40);
    const opening = [0, 500].map((d) => setTimeout(firework, d));

    let beat = 0;
    const stopMusic = startPartyMusic(() => {
      beat++;
      body.classList.add("beat");
      setTimeout(() => body.classList.remove("beat"), 120);
      if (beat % 4 === 0) firework();
    });

    return () => {
      body.classList.remove("party", "beat");
      opening.forEach(clearTimeout);
      stopMusic();
    };
  }, [allDone]);

  // cursor spotlight + cursor ring
  useEffect(() => {
    const move = (e) => {
      document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <>
      <Starfield />
      <div className="sun" aria-hidden="true" />
      <div className="grid-floor" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true" />

      <main className="content">
        <header className="hero">
          <span className="hero-tag">SYSTEM ONLINE</span>
          <h1 className="glitch" data-text="Veicamie uzdevumi">
            Veicamie uzdevumi
          </h1>
          <Typewriter lines={taglines} />
        </header>

        <section className="panel">
          <h2 className="glitch" data-text="Uzdevumi">
            Uzdevumi
          </h2>

          <form className="add-form" onSubmit={handleAdd}>
            <label>
              Jauns uzdevums
              <input
                value={newTask}
                onChange={(event) => setNewTask(event.target.value)}
                placeholder="Ko vajag izdarīt?"
              />
            </label>
            <button type="submit">Pievienot</button>
          </form>

          <div className="todo-list">
            {todos.map((todo) => {
              return (
                <ToDo
                  key={todo.id}
                  {...todo}
                  onDelete={handleDelete}
                  onToggle={handleToggle}
                  onEdit={handleEdit}
                />
              );
            })}
          </div>
        </section>

        <DiariesList />
      </main>

      {allDone && (
        <>
          <div className="lasers" aria-hidden="true" />
          <div className="strobe" aria-hidden="true" />
          <div className="victory" role="status">
            <span className="glitch" data-text="VISS IZDARĪTS!">
              VISS IZDARĪTS!
            </span>
            <span className="victory-sub">PARTY MODE ACTIVATED</span>
          </div>
        </>
      )}
    </>
  );
}

export default App;
