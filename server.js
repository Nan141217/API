require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Importar rutas
const authorRoutes = require('./routes/authorRoutes');
const bookRoutes = require('./routes/bookRoutes');
const loanRoutes = require('./routes/loanRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta raíz para verificar que la API está funcionando
app.get('/', (req, res) => {
  res.json({
    message: 'Library Management API',
    version: '1.0.0',
    endpoints: {
      users: '/api/users',
      authors: '/api/authors',
      books: '/api/books',
      loans: '/api/loans'
    }
  });
});

// Rutas de la API
app.use('/api/users', userRoutes);
app.use('/api/authors', authorRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/loans', loanRoutes);

// Manejador de rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    responseCode: 404,
    message: 'Ruta no encontrada'
  });
});

// Manejador de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    responseCode: 500,
    message: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en el puerto ${PORT}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log(`📚 Endpoints disponibles:`);
  console.log(`   - Users: http://localhost:${PORT}/api/users`);
  console.log(`   - Authors: http://localhost:${PORT}/api/authors`);
  console.log(`   - Books: http://localhost:${PORT}/api/books`);
  console.log(`   - Loans: http://localhost:${PORT}/api/loans`);
});

module.exports = app;
