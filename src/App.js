import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link, useLocation } from 'react-router-dom';

function App() {
  return (
    <div>
      <nav>
      <Link to="/">Home</Link>
      </nav>
    </div>
  );
}

export default App;
