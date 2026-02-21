import { useState } from "react";
import './ToDoList.css';

function ToDoList() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [drag, setDrag] = useState(null);

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { text: input, completed: false }]);
    setInput("");
  };

  const toggleTask = (i) =>
    setTasks(tasks.map((t, idx) => idx === i ? { ...t, completed: !t.completed } : t));

  const deleteTask = (i) => setTasks(tasks.filter((_, idx) => idx !== i));

  const handleDrop = (i) => {
    const updated = [...tasks];
    const [moved] = updated.splice(drag, 1);
    updated.splice(i, 0, moved);
    setTasks(updated);
    setDrag(null);
  };

  return (
    <div className="App-link">
      <h2>To-Do List</h2>
      <div className="input-area">
        <input type="text" value={input} placeholder="Enter Task"
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && addTask()} />
        <button onClick={addTask}>Add</button>
      </div>
      <ul>
        {tasks.map((t, i) => (
          <li key={i} draggable
            onDragStart={() => setDrag(i)}
            onDragOver={e => e.preventDefault()}
            onDrop={() => handleDrop(i)}
            className={t.completed ? "done" : ""}>
            <span onClick={() => toggleTask(i)}>{t.text}</span>
            <button onClick={() => deleteTask(i)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ToDoList;