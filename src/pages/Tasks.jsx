import { useState, useEffect } from "react";

function Tasks() {

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [title, setTitle] = useState("");

  // Save tasks whenever the tasks state changes
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add task
  const addTask = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title: title,
      completed: false
    };

    setTasks(prev => [...prev, newTask]);
    setTitle("");
  };

  // Complete task
  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  return (
    <div>
      <h1>My Tasks</h1>

      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter your task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>

      {tasks.map(task => (
        <div key={task.id}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task.id)}
          />

          <span>
            {task.completed
              ? <s>{task.title}</s>
              : task.title}
          </span>

          <button onClick={() => deleteTask(task.id)}>
            Delete
          </button>
        </div>
      ))}

      <p>Total tasks: {tasks.length}</p>
    </div>
  );
}

export default Tasks;