import React, { useState } from 'react';

export default function AddTaskForm({ onClose, defaultStatus='todo', onSubmit }){
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [priority, setPriority] = useState('Medium');

  function submit(e){
    e.preventDefault();
    if(!title.trim()) return alert('Please enter title');
    onSubmit({ title, desc, status: defaultStatus, priority });
  }

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h3>Add Task</h3>
        <form onSubmit={submit}>
          <div style={{marginBottom:8}}>
            <input className="input" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
          </div>
          <div style={{marginBottom:8}}>
            <textarea className="input" rows="3" placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} />
          </div>
          <div style={{marginBottom:8}}>
            <label className="small">Priority</label><br />
            <select value={priority} onChange={e=>setPriority(e.target.value)}>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>
          <div style={{display:'flex',gap:8,justifyContent:'flex-end'}}>
            <button type="button" onClick={onClose}>Cancel</button>
            <button className="add-btn" type="submit">Add</button>
          </div>
        </form>
      </div>
    </div>
  );
}
