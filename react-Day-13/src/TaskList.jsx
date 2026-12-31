// Day 13: this component has 3 bugs. Find them, fix them and explain each cause.
//
// How to run it: copy this file into the src folder of a Vite React project,
// then import TaskList in App.jsx and render <TaskList />.
//
// What it should do:
// - Add a new task at the top of the list
// - Mark a task as done or not done
// - Delete a task
// - Let the user type a note next to each task, and keep it with that task
// - Show how many tasks are done

import { useEffect, useState } from "react";

const initialTasks = [
  { id: 1, title: "Read about useState", done: true },
  { id: 2, title: "Read about useEffect", done: false },
  { id: 3, title: "Build the registration form", done: false },
];

export default function TaskList() {
  const [tasks, setTasks] = useState(initialTasks);
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState({ total: 0, done: 0 });

  useEffect(() => {
    setSummary({
      total: tasks.length,
      done: tasks.filter((task) => task.done).length,
    });
  });

  function handleAdd(event) {
    event.preventDefault();
    if (title.trim() === "") return;

    const newTask = { id: Date.now(), title: title.trim(), done: false };
    setTasks([newTask, ...tasks]);
    setTitle("");
  }

  function handleToggle(id) {
    const task = tasks.find((task) => task.id === id);
    task.done = !task.done;
    setTasks(tasks);
  }

  function handleDelete(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }
   
  return (
    <section>
      <h2>My Tasks</h2>
      <p>
        {summary.done} of {summary.total} done
      </p>

      <form onSubmit={handleAdd}>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="New task"
          aria-label="New task"
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => handleToggle(task.id)}
              />
              {task.title}
            </label>{" "}
            <input placeholder="Note" aria-label={`Note for ${task.title}`} />{" "}
            <button type="button" onClick={() => handleDelete(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
