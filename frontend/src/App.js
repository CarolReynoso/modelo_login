// src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/login';
import Registro from './components/registro';
import ClienteCRUD from './components/ClienteCRUD';
import './App.css';

function App() {
  const [token, setToken] = useState(null);

  const handleLoginSuccess = (userToken) => {
    setToken(userToken);
  };

  const handleLogout = () => {
    setToken(null);
  };

  return (
    <Router>
      <div className="login-page-container">
        {token ? (
          <ClienteCRUD onLogout={handleLogout} />
        ) : (
          <Routes>
            <Route path="/" element={<Login onLoginSuccess={handleLoginSuccess} />} />
            <Route path="/registro" element={<Registro />} />
          </Routes>
        )}
      </div>
    </Router>
  );
}

export default App;