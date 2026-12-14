
import express from 'express';
import dotenv from 'dotenv';

import { connectDb } from './config/database.js';
import artistaRoutes from './routes/artistaRoutes.js';

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

// Configuración CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }

  next();
});

// Middleware para recibir JSON
app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API de artistas funcionando correctamente'
  });
});

// Rutas de artistas
app.use('/api/artistas', artistaRoutes);

// Función para iniciar el servidor
const iniciarServidor = async (): Promise<void> => {
  await connectDb();

  app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
  });
};

// Iniciar el servidor una sola vez
iniciarServidor().catch((error) => {
  console.error('Error al iniciar la aplicación:', error);
  process.exit(1);
});

// Empezar con los Usuarios login, logout, etc.
// Segunda parte creacion de listas y likes de canciones

