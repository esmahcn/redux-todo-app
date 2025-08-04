import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/todoSlice";

export default function Task({ task }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [description, setDescription] = useState(task.description);

  function handleToggle() {
    dispatch(toggleTask(task.id));
  }

  function handleSave() {
    if (description.trim().length < 1) {
      alert("Description cannot be empty");
      return;
    }
    dispatch(editTask({ id: task.id, description }));
    setIsEditing(false);
  }

  return (
    <div
      className={`p-3 rounded border flex items-center justify-between ${
        task.isDone ? "bg-green-100 border-green-400" : "bg-white border-gray-300"
      }`}
    >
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
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border rounded px-2 py-1"
          />
        ) : (
          <span
            className={`select-none ${task.isDone ? "line-through text-gray-500" : ""}`}
            onDoubleClick={() => setIsEditing(true)}
          >
            {task.description}
          </span>
        )}
      </div>

      {isEditing && (
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
          >
            Save
          </button>
          <button
            onClick={() => {
              setDescription(task.description);
              setIsEditing(false);
            }}
            className="bg-gray-300 px-3 py-1 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}