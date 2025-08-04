import React from "react";
import AddTask from "./components/AddTask";
import FilterTasks from "./components/FilterTasks";
import ListTask from "./components/ListTask";

export default function App() {
  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Todo App with Redux</h1>
      <AddTask />
      <FilterTasks />
      <ListTask />
    </div>
  );
}