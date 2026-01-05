import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchTodos = createAsyncThunk("todo/fetchTodos", async () => {
  const res = await axios.get("http://localhost:3000/api/todos");
  return res.data;
});
export const createTodo = createAsyncThunk(
  "todo/createTodo",
  async (newTodo) => {
    const res = await axios.post("http://localhost:3000/api/todos", newTodo);
    return res.data; 
  }
);
export const updateTodo = createAsyncThunk(
  "todo/updateTodo",
  async ({ id, updatedTodo }) => {
    const res = await axios.put(
      `http://localhost:3000/api/todos/${id}`,
      updatedTodo
    );
    return res.data; 
  }
);
export const deleteTodo = createAsyncThunk("todo/deleteTodo", async (id) => {
  await axios.delete(`http://localhost:3000/api/todos/${id}`);
  return id; 
});

// 2️⃣ Slice
const todoSlice = createSlice({
  name: "todo",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error";
      })
      // createTodo
      .addCase(createTodo.pending, (state) => {
        state.loading = true;
      })
      .addCase(createTodo.fulfilled, (state, action) => {
        state.loading = false;
        state.data.push(action.payload); 
      })
      .addCase(createTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error";
      })
      // updateTodo
      .addCase(updateTodo.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateTodo.fulfilled, (state, action) => {
        state.loading = false;
        // نحدث الـ todo في الـ state
        const index = state.data.findIndex(
          (todo) => todo.id === action.payload.id
        );
        if (index !== -1) {
          state.data[index] = action.payload;
        }
      })
      .addCase(updateTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error";
      })
      .addCase(deleteTodo.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.loading = false;
        state.data = state.data.filter((todo) => todo.id !== action.payload);
      })
      .addCase(deleteTodo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error";
      });
  },
});

export default todoSlice.reducer;
