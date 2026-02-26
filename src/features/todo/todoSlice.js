import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  todos: []
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.todos.push({
        id: Date.now(),
        text: action.payload,
        status: "pending"
      });
    },

    updateStatus: (state, action) => {
      const { id, status } = action.payload;
      const task = state.todos.find(t => t.id === id);
      if (task) {
        task.status = status;
      }
    },

    deleteTask: (state, action) => {
      state.todos = state.todos.filter(t => t.id !== action.payload);
    }
  }
});

export const { addTask, updateStatus, deleteTask } = todoSlice.actions;
export default todoSlice.reducer;