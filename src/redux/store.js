import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './tasksSlice';

// Load from localStorage
function loadState(){
  try{
    const serialized = localStorage.getItem('creativeupaay_tasks_v1');
    if(!serialized) return undefined;
    return JSON.parse(serialized);
  }catch(e){
    console.warn('Failed to load state', e);
    return undefined;
  }
}

function saveState(state){
  try{
    const serialized = JSON.stringify(state);
    localStorage.setItem('creativeupaay_tasks_v1', serialized);
  }catch(e){
    console.warn('Failed to save state', e);
  }
}

const preloaded = loadState();

const store = configureStore({
  reducer: {
    tasks: tasksReducer
  },
  preloadedState: preloaded
});

store.subscribe(() => {
  saveState({
    tasks: store.getState().tasks
  });
});

export default store;
