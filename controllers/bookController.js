const dataManager = require('../data/DataManager');
const { sendResponse } = require('../util/responseHelper');

// Obtener todos los libros
exports.getAllBooks = (req, res) => {
  const books = dataManager.getAllBooks();
  sendResponse(res, 200, 'Libros obtenidos correctamente', books);
};

// Obtener un libro por ID
exports.getBookById = (req, res) => {
  const book = dataManager.getBookById(req.params.id);
  if (!book) {
    return sendResponse(res, 404, 'Libro no encontrado');
  }
  sendResponse(res, 200, 'Libro obtenido correctamente', book);
};

// Crear un nuevo libro
exports.createBook = (req, res) => {
  const result = dataManager.createBook(req.body);
  if (!result.success) {
    return sendResponse(res, 400, result.message);
  }
  sendResponse(res, 201, 'Libro creado correctamente', result.data);
};

// Actualizar un libro
exports.updateBook = (req, res) => {
  const result = dataManager.updateBook(req.params.id, req.body);
  if (!result.success) {
    return sendResponse(res, 404, result.message);
  }
  sendResponse(res, 200, 'Libro actualizado correctamente', result.data);
};

// Eliminar un libro
exports.deleteBook = (req, res) => {
  const result = dataManager.deleteBook(req.params.id);
  if (!result.success) {
    return sendResponse(res, 400, result.message);
  }
  sendResponse(res, 200, result.message);
};
