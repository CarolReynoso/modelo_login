// src/components/ClienteCRUD.js
import React from 'react';
import ClientesList from './ClientesList'; // Asegúrate de que el nombre del archivo sea correcto
import ClienteForm from './ClienteForm'; // Asegúrate de que el nombre del archivo sea correcto

const ClienteCRUD = () => {
  return (
    <div className="crud-container">
      <h2 className="crud-title">Gestión de Clientes</h2>
      <div className="crud-content">
        <ClienteForm />
        <ClientesList />
      </div>
    </div>
  );
};

export default ClienteCRUD;