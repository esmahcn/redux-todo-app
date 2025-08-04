import React from "react";
import { useSelector } from "react-redux";
import Task from "./Task";

export default function ListTask() {
  const tasks = useSelector((state) => {
    switch (state.todos.filter) {
      case "done":
        return state.todos.tasks.filter((t) => t.isDone);
      case "notdone":
        return state.todos.tasks.filter((t) => !t.isDone);
      default:
        return state.todos.tasks;
    }
  });

  if (tasks.length === 0) {
    return <p className="text-center mt-6 text-gray-500">No tasks found.</p>;
  }

  return (
    <div className="space-y-2 mt-4">
      {tasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
}