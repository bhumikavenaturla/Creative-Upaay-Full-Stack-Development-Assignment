import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../redux/tasksSlice';

export default function FilterBar(){
  const dispatch = useDispatch();
  const filter = useSelector(s => s.tasks.filter);
  const onChange = (e) => dispatch(setFilter(e.target.value));
  return (
    <div className="filter-bar">
      <label className="small">Filter by priority:</label>
      <select value={filter} onChange={onChange}>
        <option>All</option>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>
      <div style={{flex:1}} />
      <div className="small">Tip: Add task in any column and use move buttons to change status.</div>
    </div>
  );
}
