import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../redux/todoSlice";

export default function FilterTasks() {
  const dispatch = useDispatch();
  const filter = useSelector(state => state.todos.filter);

  return (
    <div className="flex justify-center gap-4 mb-4">
      {["all", "done", "notdone"].map((f) => (
        <button
          key={f}
          onClick={() => dispatch(setFilter(f))}
          className={`px-4 py-2 rounded ${
            filter === f
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          {f === "all" ? "All" : f === "done" ? "Done" : "Not Done"}
        </button>
      ))}
    </div>
  );
}