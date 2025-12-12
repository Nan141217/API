const dataManager = require('../data/DataManager');
const { sendResponse } = require('../util/responseHelper');

// Obtener todos los autores
exports.getAllAuthors = (req, res) => {
  const authors = dataManager.getAllAuthors();
  sendResponse(res, 200, 'Autores obtenidos correctamente', authors);
};

// Obtener un autor por ID
exports.getAuthorById = (req, res) => {
  const author = dataManager.getAuthorById(req.params.id);
  if (!author) {
    return sendResponse(res, 404, 'Autor no encontrado');
  }
  sendResponse(res, 200, 'Autor obtenido correctamente', author);
};

// Crear un nuevo autor
exports.createAuthor = (req, res) => {
  const result = dataManager.createAuthor(req.body);
  if (!result.success) {
    return sendResponse(res, 400, result.message);
  }
  sendResponse(res, 201, 'Autor creado correctamente', result.data);
};

// Actualizar un autor
exports.updateAuthor = (req, res) => {
  const result = dataManager.updateAuthor(req.params.id, req.body);
  if (!result.success) {
    return sendResponse(res, 404, result.message);
  }
  sendResponse(res, 200, 'Autor actualizado correctamente', result.data);
};

// Eliminar un autor
exports.deleteAuthor = (req, res) => {
  const result = dataManager.deleteAuthor(req.params.id);
  if (!result.success) {
    return sendResponse(res, 400, result.message);
  }
  sendResponse(res, 200, result.message);
};
