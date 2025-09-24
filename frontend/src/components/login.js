// src/components/Login.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // <-- IMPORTA LINK AQUI

const Login = ({ onLoginSuccess }) => {
  const [nombre_usuario, setNombreUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await fetch('http://localhost:3001/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nombre_usuario, contrasena }),
      });

      const data = await response.json();

      if (response.ok) {
        onLoginSuccess(data.token);
      } else {
        setError(data.error || 'Error en el login.');
      }
    } catch (err) {
      setError('No se pudo conectar con el servidor.');
    }
  };


 return (
    <div className="login-page-container">
      <h1 className="main-title">Sistema de Gestión de Inventario Farmacéutico</h1>
      <div className="wrape">
        <h2>Iniciar Sesión</h2>
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label htmlFor="nombre_usuario">Nombre de usuario</label>
            <input
              id="nombre_usuario"
              type="text"
              value={nombre_usuario}
              onChange={(e) => setNombreUsuario(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="contrasena">Contraseña</label>
            <input
              id="contrasena"
              type="password"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-button">Entrar</button>

          {error && <p className="error-message">{error}</p>}

          <div className="signUp-link">
            <p>¿No tienes una cuenta? <Link to="/registro">Regístrate</Link></p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;