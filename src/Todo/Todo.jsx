import { useState, useEffect } from "react";
import Card from "../Cards/Cards";
import Empty from "./Empty";
import Navbar from "../Navbar/Navbar";

function Todo() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState("");
  const [des, setDes] = useState("");
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all"); // all, incomplete, completed, today

  const TITLE_LIMIT = 25;
  const DES_LIMIT = 100;

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(tasks));
  }, [tasks]);

  const handleTitleChange = (e) => {
    const value = e.target.value;
    if (value.length > TITLE_LIMIT) setError(`Title cannot exceed ${TITLE_LIMIT} characters`);
    else { setError(""); setTitle(value); }
  };

  const handleDesChange = (e) => {
    const value = e.target.value;
    if (value.length > DES_LIMIT) setError(`Description cannot exceed ${DES_LIMIT} characters`);
    else { setError(""); setDes(value); }
  };

  const addTask = (e) => {
    e.preventDefault();
    if (!title.trim() || !des.trim()) { setError("Please fill all fields"); return; }
    if (title.length > TITLE_LIMIT || des.length > DES_LIMIT) return;

    const newTask = { id: Date.now(), title, des, done: false, createdAt: new Date().toLocaleString() };
    setTasks([...tasks, newTask]);
    setTitle(""); setDes(""); setError("");
  };

  const toggleDone = (id) => setTasks(tasks.map(task => task.id === id ? { ...task, done: !task.done } : task));
  const deleteTask = (id) => setTasks(tasks.filter(task => task.id !== id));

  // Filtered tasks
  const filteredTasks = tasks.filter(task => {
    if (filter === "all") return true;
    if (filter === "incomplete") return !task.done;
    if (filter === "completed") return task.done;
    if (filter === "today") {
      const today = new Date().toLocaleDateString();
      return new Date(task.createdAt).toLocaleDateString() === today;
    }
    return true;
  });

  // Button style helper
  const activeStyle = "px-6 py-2 rounded-xl transition scale-105 font-semibold";
  const inactiveStyle = "px-6 py-2 rounded-xl transition hover:scale-105";

  return (
    <>
      <Navbar />

      {/* Input Form */}
      <div className="mt-32 w-full flex justify-center px-4">
        <form className="flex flex-col gap-4 w-full max-w-md bg-white p-6 rounded-xl shadow-lg border border-gray-200">
          <input
            type="text"
            placeholder="Enter title…"
            value={title}
            onChange={handleTitleChange}
            className="text-black border border-gray-400 px-3 py-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500 w-full"
          />
          <textarea
            placeholder="Enter detailed description…"
            value={des}
            onChange={handleDesChange}
            rows={5}
            className="text-black border border-gray-400 px-3 py-3 rounded-md outline-none resize-none focus:ring-2 focus:ring-blue-500 w-full"
          ></textarea>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            onClick={addTask}
            className="bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition w-full"
          >
            Add Task
          </button>
        </form>
      </div>

      {/* Filter Buttons */}
      <div className="w-full flex flex-wrap justify-center gap-4 mt-5 px-4">
        <button
          onClick={() => setFilter("all")}
          className={`${filter === "all" ? "bg-blue-500 text-white" : "bg-gray-200 text-black"} ${activeStyle}`}
        >
          All tasks
        </button>
        <button
          onClick={() => setFilter("incomplete")}
          className={`${filter === "incomplete" ? "bg-red-500 text-white" : "bg-gray-200 text-black"} ${activeStyle}`}
        >
          Incomplete tasks
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={`${filter === "completed" ? "bg-green-500 text-white" : "bg-gray-200 text-black"} ${activeStyle}`}
        >
          Completed tasks
        </button>
        <button
          onClick={() => setFilter("today")}
          className={`${filter === "today" ? "bg-purple-500 text-white" : "bg-gray-200 text-black"} ${activeStyle}`}
        >
          Today's Tasks
        </button>
      </div>

      {/* Task List */}
      {filteredTasks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl m-auto mt-5 p-4">
          {filteredTasks.map((t) => (
            <Card
              key={t.id}
              id={t.id}
              title={t.title}
              des={t.des}
              done={t.done}
              createdAt={t.createdAt}
              toggleDone={toggleDone}
              deleteTask={deleteTask}
            />
          ))}
        </div>
      ) : <Empty />}
    </>
  );
}

export default Todo;
