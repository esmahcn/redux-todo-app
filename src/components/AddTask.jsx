import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/todoSlice";

export default function AddTask() {
  const dispatch = useDispatch();
  const [description, setDescription] = useState("");

  function handleAdd(e) {
    e.preventDefault();
    dispatch(addTask({ description, isDone: false }));
    setDescription("");
  }

  return (
    <form onSubmit={handleAdd}>
      <input
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Add new task"
      />
      <button type="submit">Add</button>
    </form>
  );
}