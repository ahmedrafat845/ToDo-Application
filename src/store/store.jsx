import { configureStore } from '@reduxjs/toolkit';
import todoReducer from './todoSlice';
import formReducer from './formSlice'

export const store = configureStore({
  reducer: {
    todo: todoReducer,
    form:formReducer
  },
});


