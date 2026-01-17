import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isOpen: false,
  mode: "add",        // add | edit
  selectedTodo: null, 
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    openAddForm: (state) => {
      state.isOpen = true;
      state.mode = "add";
      state.selectedTodo = null;
    },
    openEditForm: (state, action) => {
      state.isOpen = true;
      state.mode = "edit";
      state.selectedTodo = action.payload;
    },
    closeForm: (state) => {
      state.isOpen = false;
      state.selectedTodo = null;
    },
  },
});

export const { openAddForm, openEditForm, closeForm } =
  formSlice.actions;

export default formSlice.reducer;
