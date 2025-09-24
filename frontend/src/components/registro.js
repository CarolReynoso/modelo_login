// src/components/Registro.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Registro = () => {
  const [nombre_usuario, setNombreUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [mensaje, setMensaje] = useState('');
  const navigate = useNavigate();

  const handleRegistro = async (e) => {
    e.preventDefault();
    setMensaje('');

    try {
      const response = await fetch('http://localhost:3001/registro', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nombre_usuario, contrasena }),
      });

      const data = await response.json();

      if (response.ok) {
        setMensaje("¡Registro exitoso! Ahora puedes iniciar sesión.");
        setTimeout(() => {
          navigate('/'); // Redirige a la página de login
        }, 2000);
      } else {
        setMensaje(data.error || 'Error en el registro.');
      }
    } catch (err) {
      setMensaje('No se pudo conectar con el servidor.');
    }
  };

  return (
    <div className="wrape">
      <h2>Registro</h2>
      <form onSubmit={handleRegistro}>
        <div className="input-group">
          <label htmlFor="nombre_usuario">Nombre de usuario</label>
          <input
            type="text"
            id="nombre_usuario"
            value={nombre_usuario}
            onChange={(e) => setNombreUsuario(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="contrasena">Contraseña</label>
          <input
            type="password"
            id="contrasena"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="login-button">Registrarse</button>
        {mensaje && <p className="error-message">{mensaje}</p>}

        <div className="signUp-link">
          <p>
            ¿Ya tienes una cuenta? <Link to="/">Inicia sesión</Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Registro;