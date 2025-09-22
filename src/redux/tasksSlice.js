import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

const initialState = {
  items: [
    { id: uuidv4(), title: 'Design landing', desc: 'Create hero section', status: 'todo', priority: 'High' },
    { id: uuidv4(), title: 'API integration', desc: 'Connect auth endpoints', status: 'inprogress', priority:'Medium' },
    { id: uuidv4(), title: 'Deploy', desc: 'Deploy to Netlify', status: 'done', priority:'Low' }
  ],
  filter: 'All' // All, High, Medium, Low
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers:{
    addTask(state, action){
      const { title, desc, status, priority } = action.payload;
      state.items.push({ id: uuidv4(), title, desc, status, priority });
    },
    moveTask(state, action){
      const { id, status } = action.payload;
      const t = state.items.find(x => x.id === id);
      if(t) t.status = status;
    },
    setFilter(state, action){
      state.filter = action.payload;
    },
    deleteTask(state, action){
      state.items = state.items.filter(x => x.id !== action.payload);
    },
    editTask(state, action){
      const { id, title, desc, priority } = action.payload;
      const t = state.items.find(x => x.id === id);
      if(t){
        t.title = title; t.desc = desc; t.priority = priority;
      }
    }
  }
});

export const { addTask, moveTask, setFilter, deleteTask, editTask } = tasksSlice.actions;
export default tasksSlice.reducer;
