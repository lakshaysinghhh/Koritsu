import { useParams, useNavigate } from "react-router-dom";

function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  let tasks = JSON.parse(localStorage.getItem("todos")) || [];
  let task = tasks.find((t) => t.id == id);

  if (!task) return <h1 className="text-center mt-20">Task not found</h1>;

  return (
    <div className="w-[90%] max-w-2xl m-auto mt-10 bg-white p-6 rounded-2xl shadow">
      <h1 className="text-3xl font-bold mb-4">{task.title}</h1>

      <p className="text-gray-700 mb-5 whitespace-pre-wrap">
        {task.des}
      </p>

      <p className="text-sm italic text-gray-500 mb-3">
        Created on: {task.createdAt}
      </p>

      <div className="flex gap-4 mt-6">
        <button
          onClick={() => navigate(`/edit/${task.id}`)}
          className="px-5 py-2 bg-blue-600 text-white rounded-md"
        >
          Edit
        </button>

        <button
          onClick={() => navigate("/")}
          className="px-5 py-2 bg-gray-500 text-white rounded-md"
        >
          Back
        </button>
      </div>
    </div>
  );
}

export default TaskDetails;
