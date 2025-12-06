import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();

  let tasks = JSON.parse(localStorage.getItem("todos")) || [];
  let task = tasks.find((t) => t.id == id);

  const [title, setTitle] = useState(task?.title || "");
  const [des, setDes] = useState(task?.des || "");

  const saveTask = (e) => {
    e.preventDefault();

    let updated = tasks.map((t) =>
      t.id == id ? { ...t, title, des } : t
    );

    localStorage.setItem("todos", JSON.stringify(updated));

    navigate("/");
  };

  if (!task) return <h1 className="text-center mt-20">Task not found</h1>;

  return (
    <div className="w-[90%] max-w-lg m-auto mt-10 bg-white p-6 rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-4">Edit Task</h1>

      <form className="flex flex-col gap-4">

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border px-3 py-2 rounded"
          placeholder="Edit title"
        />

        <textarea
          value={des}
          onChange={(e) => setDes(e.target.value)}
          rows={5}
          className="border px-3 py-2 rounded"
        ></textarea>

        <button
          onClick={saveTask}
          className="bg-green-600 text-white py-2 rounded"
        >
          Save
        </button>

        <button
          onClick={() => navigate(-1)}
          className="bg-gray-600 text-white py-2 rounded"
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditTask;
