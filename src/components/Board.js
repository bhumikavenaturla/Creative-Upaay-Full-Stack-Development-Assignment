import React from 'react';
import Column from './Column';

export default function Board(){
  const columns = [
    { id: 'todo', title: 'To Do' },
    { id: 'inprogress', title: 'In Progress' },
    { id: 'done', title: 'Done' }
  ];
  return (
    <div className="board">
      {columns.map(col => <Column key={col.id} id={col.id} title={col.title} />)}
    </div>
  );
}
