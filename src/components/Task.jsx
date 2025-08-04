import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/todoSlice";

export default function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [desc, setDesc] = useState(task.description);

  function handleToggle() {
    dispatch(toggleTask(task.id));
  }

  function handleSave() {
    if (desc.trim() === "") return;
    dispatch(editTask({ id: task.id, description: desc.trim() }));
    setIsEditing(false);
  }

  return (
    <div className="flex items-center justify-between bg-white p-3 rounded shadow">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={handleToggle}
          className="w-5 h-5"
        />
        {isEditing ? (
          <input
            type="text"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="border-b border-gray-400 focus:outline-none"
          />
        ) : (
          <span className={`select-none ${task.isDone ? "line-through text-gray-500" : ""}`}>
            {task.description}
          </span>
        )}
      </div>

      <div>
        {isEditing ? (
          <button
            onClick={handleSave}
            className="text-green-600 hover:underline mr-2"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-600 hover:underline mr-2"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
}