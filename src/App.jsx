import React from "react";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import Filter from "./components/FilterTasks"; // استوردت باسم Filter

export default function App() {
  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Todo App with Redux</h1>
      <AddTask />
      <Filter />  {/* استعمل اسم Filter هنا */}
      <ListTask />
    </div>
  );
}