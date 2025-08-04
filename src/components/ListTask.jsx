import React from "react";
import { useSelector } from "react-redux";
import Task from "./Task";

export default function ListTask() {
  // نجيب المهام من الريدوكس ستور
  const tasks = useSelector((state) => state.todos.tasks);
  const filter = useSelector((state) => state.todos.filter); // لو تضيف فلتر لاحقًا

  // طبق الفلترة لو حابب
  const filteredTasks = tasks.filter((task) => {
    if (filter === "done") return task.isDone === true;
    if (filter === "notdone") return task.isDone === false;
    return true;
  });

  if (filteredTasks.length === 0)
    return <p className="text-center text-gray-500 mt-4">No tasks found.</p>;

  return (
    <div className="space-y-2">
      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
}