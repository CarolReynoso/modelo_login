const sql = require('mssql');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const config = {
    user: 'carol',
    password: '1234',
    server: 'CAROL',
    database: 'FarmaciaDBManager',
    options: {
        trustedConnection: true,
        enableArithAbort: true
    }
};

const SECRET_KEY = 'TuClaveSecretaSuperSegura'; 

async function login(req, res) {
    const { nombre_usuario, contrasena } = req.body;

    if (!nombre_usuario || !contrasena) {
        return res.status(400).json({ error: 'Faltan credenciales.' });
    }

    try {
        await sql.connect(config);
        const request = new sql.Request();
        request.input('nombre_usuario', sql.NVarChar, nombre_usuario);

        const result = await request.query('SELECT * FROM Usuarios WHERE Username = @nombre_usuario');
        const user = result.recordset[0];

        if (!user) {
            return res.status(401).json({ error: 'Credenciales inválidas.' });
        }

        // CAMBIO: user.PasswordHash a user.PasswordUser
        const isMatch = await bcrypt.compare(contrasena, user.PasswordUser); 

        if (!isMatch) {
            return res.status(401).json({ error: 'Credenciales inválidas.' });
        }

        const token = jwt.sign({ id: user.UsuarioID, rol: user.RolID }, SECRET_KEY, { expiresIn: '1h' }); 

        res.status(200).json({ mensaje: 'Login exitoso', token });

    } catch (err) {
        console.error('Error en el login:', err);
        res.status(500).json({ error: 'Error del servidor.' });
    } finally {
        sql.close();
    }
}

async function register(req, res) {
    const { nombre_usuario, contrasena } = req.body;

    try {
        const salt = await bcrypt.genSalt(10);
        const contrasena_hash = await bcrypt.hash(contrasena, salt);

        await sql.connect(config);
        const request = new sql.Request();
        request.input('nombre_usuario', sql.NVarChar, nombre_usuario);
        request.input('PasswordUser', sql.NVarChar, contrasena_hash); // CAMBIO: 'PasswordHash' a 'PasswordUser'

        // CAMBIO: 'PasswordHash' a 'PasswordUser'
        await request.query('INSERT INTO Usuarios (Username, PasswordUser) VALUES (@nombre_usuario, @PasswordUser)');

        res.status(201).json({ mensaje: 'Usuario registrado exitosamente.' });

    } catch (err) {
        console.error('Error al registrar usuario:', err);
        res.status(500).json({ error: 'Error del servidor.' });
    } finally {
        sql.close();
    }
}

module.exports = {
    login,
    register
};