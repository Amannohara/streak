import { useState, useEffect } from "react";
import "./App.css";

/* ------------------------------------------------------------------
   1. COMPONENTS + JSX
   A component is a function whose name starts with a capital letter.
   It returns JSX, which looks like HTML but is really JavaScript.
------------------------------------------------------------------- */
function Header() {
  return (
    <header className="header">
      <h1>Learn React from the basics</h1>
      <p>
        Each lesson below shows one core idea. Read the code in App.jsx
        next to the result on the page.
      </p>
    </header>
  );
}

/* A wrapper component. Whatever you put between <Lesson> ... </Lesson>
   arrives as the special prop called "children". */
function Lesson({ title, children }) {
  return (
    <section className="lesson">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------
   2. PROPS
   Props are the inputs of a component, like function arguments.
   They are read-only. "role" has a default value.
------------------------------------------------------------------- */
function Greeting({ name, role = "learner" }) {
  return (
    <p>
      Hello, <strong>{name}</strong>! You are a React {role}.
    </p>
  );
}

/* ------------------------------------------------------------------
   3. STATE (useState)
   State is data that changes over time. When you call the setter,
   React re-renders the component with the new value.
------------------------------------------------------------------- */
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="row">
      <button onClick={() => setCount(count - 1)}>-1</button>
      <span className="count">{count}</span>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button className="ghost" onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------
   4. CONDITIONAL RENDERING
   Use a boolean in state, then show or hide UI with && or ? :
------------------------------------------------------------------- */
function Toggle() {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Hide" : "Show"} the secret
      </button>
      {visible && (
        <p className="note">
          React re-runs your component whenever state changes, then updates
          only the parts of the page that are different.
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------
   5. CONTROLLED INPUT + EVENTS
   The input's value lives in state. Every keystroke calls onChange,
   which updates state, which re-renders the input with the new value.
------------------------------------------------------------------- */
function NameBox() {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        type="text"
        placeholder="Type your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {name ? <Greeting name={name} /> : <p className="muted">Waiting for a name...</p>}
    </div>
  );
}

/* ------------------------------------------------------------------
   6. LISTS, KEYS AND FORMS
   Render arrays with .map(). Each item needs a stable, unique "key"
   so React can track it. Never mutate state: make a new array.
------------------------------------------------------------------- */
function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Read about components", done: true },
    { id: 2, text: "Practice useState", done: false },
  ]);
  const [text, setText] = useState("");

  function addTodo(e) {
    e.preventDefault(); // stop the browser from reloading the page
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text: text.trim(), done: false }]);
    setText("");
  }

  function toggleTodo(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div>
      <form className="row" onSubmit={addTodo}>
        <input
          type="text"
          placeholder="Add a task"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul className="todos">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.done ? "done" : ""}>
            <label>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
              />
              <span>{todo.text}</span>
            </label>
            <button className="ghost small" onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <p className="muted">
        {remaining} of {todos.length} tasks left
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------
   7. SIDE EFFECTS (useEffect)
   useEffect runs code after the component renders: timers, fetching
   data, changing document.title. The returned function is cleanup.
   The [] means "run once when the component first appears".
------------------------------------------------------------------- */
function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id); // cleanup when the component disappears
  }, []);

  // This effect re-runs every time "seconds" changes (it is in the array).
  useEffect(() => {
    document.title = `React basics - ${seconds}s`;
  }, [seconds]);

  return (
    <p>
      You have been on this page for <strong>{seconds}</strong> seconds.
      Check the browser tab title too.
    </p>
  );
}

/* ------------------------------------------------------------------
   THE PAGE
   App is the root component. It is just other components put together.
------------------------------------------------------------------- */
export default function App() {
  return (
    <div className="page">
      <Header />

      <main>
        <Lesson title="1. Components and props">
          <Greeting name="Aman" role="beginner" />
          <Greeting name="World" />
        </Lesson>

        <Lesson title="2. State with useState">
          <Counter />
        </Lesson>

        <Lesson title="3. Conditional rendering">
          <Toggle />
        </Lesson>

        <Lesson title="4. Inputs and events">
          <NameBox />
        </Lesson>

        <Lesson title="5. Lists, keys and forms">
          <TodoList />
        </Lesson>

        <Lesson title="6. Side effects with useEffect">
          <Timer />
        </Lesson>
      </main>

      <footer className="footer">
        Next steps: split components into their own files, learn React Router,
        then fetch data from an API.
      </footer>
    </div>
  );
}
