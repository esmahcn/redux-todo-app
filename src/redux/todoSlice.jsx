import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tasks: [],
  filter: "all", // all, done, notdone
};

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
   addTask(state, action) {
  const newTask = {
    id: Date.now(), 
    ...action.payload,
  };
  state.tasks.push(newTask);
},
    toggleTask(state, action) {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
    },
    editTask(state, action) {
      const { id, description } = action.payload;
      const task = state.tasks.find(t => t.id === id);
      if (task) task.description = description;
    },
    setFilter(state, action) {
      state.filter = action.payload; // 'all', 'done', 'notdone'
    }
  }
});

export const { addTask, toggleTask, editTask, setFilter } = todoSlice.actions;

export default todoSlice.reducer;