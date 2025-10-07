import { configureStore, createSlice } from '@reduxjs/toolkit';

const todoSlice = createSlice({
  name: 'todo',
  initialState: { list: [] },
  reducers: {
    addTodo: (state, action) => {
      state.list.push(action.payload);
    },
  },
});

export const { addTodo } = todoSlice.actions;

export const store = configureStore({
  reducer: {
    todo: todoSlice.reducer,
  },
});