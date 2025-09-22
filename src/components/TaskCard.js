import React from 'react';
import { useDispatch } from 'react-redux';
import { moveTask, deleteTask } from '../redux/tasksSlice';

export default function TaskCard({ task }){
  const dispatch = useDispatch();
  const onMove = (status) => dispatch(moveTask({ id: task.id, status }));
  return (
    <div className="card">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <strong>{task.title}</strong>
        <span className="small">{task.priority}</span>
      </div>
      <p className="small">{task.desc}</p>
      <div style={{display:'flex',gap:6,marginTop:8}}>
        {task.status !== 'todo' && <button className="move-btn" onClick={()=>onMove('todo')}>To Do</button>}
        {task.status !== 'inprogress' && <button className="move-btn" onClick={()=>onMove('inprogress')}>In Progress</button>}
        {task.status !== 'done' && <button className="move-btn" onClick={()=>onMove('done')}>Done</button>}
        <div style={{flex:1}} />
        <button className="move-btn" onClick={()=>dispatch(deleteTask(task.id))}>Delete</button>
      </div>
    </div>
  );
}
