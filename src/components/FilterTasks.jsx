import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../redux/todoSlice";

export default function Filter() {
  const dispatch = useDispatch();
  const filter = useSelector((state) => state.todos.filter);

  return (
    <div className="flex gap-3 mt-4">
      {["all", "done", "notdone"].map((f) => (
        <button
          key={f}
          onClick={() => dispatch(setFilter(f))}
          className={`px-3 py-1 rounded ${
            filter === f ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          {f === "all" ? "All" : f === "done" ? "Done" : "Not Done"}
        </button>
      ))}
    </div>
  );
}