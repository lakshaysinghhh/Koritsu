import { MdCheckBoxOutlineBlank, MdDeleteForever } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import { IoCheckbox } from "react-icons/io5";

function Card({ id, title, des, done, createdAt, toggleDone, deleteTask, onEdit }) {
  // Show max 100 words
  const maxWords = 100;
  const preview = des.split(" ").length > maxWords ? des.split(" ").slice(0, maxWords).join(" ") + "..." : des;

  return (
    <div className="card w-full bg-white border border-gray-300 rounded-xl shadow-lg p-5 flex flex-col justify-between hover:shadow-xl transition h-72">
      {/* Title */}
      <h2 className="text-black text-lg font-bold mb-3">{title}</h2>

      {/* Description */}
      <p className="text-black mb-4 break-words">{preview}</p>

      {/* Time */}
      <p className="text-xs text-gray-500 italic mb-4">Added on: {createdAt}</p>

      {/* Footer */}
      <div className="flex flex-wrap justify-between items-center gap-2">
        {/* Checkbox */}
        <div onClick={() => toggleDone(id)} className="cursor-pointer">
          {done ? <IoCheckbox size={24} className="text-green-600" /> : <MdCheckBoxOutlineBlank size={24} className="text-gray-600" />}
        </div>

        {/* Status */}
        <button
          onClick={() => toggleDone(id)}
          className={`px-3 py-1 rounded-full text-white ${done ? "bg-green-600" : "bg-red-600"}`}
        >
          {done ? "Done" : "Pending"}
        </button>

        {/* Edit */}
        {onEdit && (
          <div onClick={() => onEdit(id)} className="cursor-pointer text-blue-500">
            <FaRegEdit size={20} />
          </div>
        )}

        {/* Delete */}
        <div onClick={() => deleteTask(id)} className="cursor-pointer text-red-600">
          <MdDeleteForever size={24} />
        </div>
      </div>
    </div>
  );
}

export default Card;
