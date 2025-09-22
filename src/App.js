import React from 'react';
import Board from './components/Board';
import FilterBar from './components/FilterBar';

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Creative Upaay - Task Dashboard</h1>
      </header>
      <main>
        <FilterBar />
        <Board />
      </main>
      <footer className="footer">
        <small>Built with React + Redux • State persisted to Local Storage</small>
      </footer>
    </div>
  );
}

export default App;
