const express = require("express");
const cors = require('cors'); // <-- Agrega esta línea
require("dotenv").config();

const clientesRoutes = require("./routes/clientesRoutes");
const tiposDocumentosRoutes = require("./routes/tiposDocumentosRoutes");
const authController = require('./controllers/authController');

// DECLARA 'app' y sus middlewares AQUÍ, al principio del archivo
const app = express(); 
app.use(express.json());
app.use(cors({
    origin: 'http://localhost:3000' // Esta es la URL de tu frontend
}));
// AHORA SÍ, DEFINE LAS RUTAS CON LA VARIABLE 'app'
app.post("/login", authController.login);
app.post("/register", authController.register);

// Rutas
app.use("/clientes", clientesRoutes);
app.use("/tiposdocumentos", tiposDocumentosRoutes);

// Test
app.get("/", (req, res) => {
    res.send("Backend funcionando 🚀");
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});