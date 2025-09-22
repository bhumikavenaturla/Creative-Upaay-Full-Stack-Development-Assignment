import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import TaskCard from './TaskCard';
import AddTaskForm from './AddTaskForm';
import { addTask } from '../redux/tasksSlice';

export default function Column({ id, title }){
  const items = useSelector(s => s.tasks.items);
  const filter = useSelector(s => s.tasks.filter);
  const dispatch = useDispatch();
  const [showAdd, setShowAdd] = useState(false);

  const filtered = items.filter(t => t.status === id && (filter === 'All' || t.priority === filter));

  return (
    <div className="column">
      <div className="col-header">
        <h3>{title} <span className="small">({filtered.length})</span></h3>
        <div className="controls">
          <button className="add-btn" onClick={() => setShowAdd(true)}>+ Add</button>
        </div>
      </div>
      <div className="tasks">
        {filtered.map(t => <TaskCard task={t} key={t.id} />)}
      </div>

      {showAdd && <AddTaskForm onClose={() => setShowAdd(false)} defaultStatus={id} onSubmit={(data) => { dispatch(addTask(data)); setShowAdd(false); }} />}
    </div>
  );
}
