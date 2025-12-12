const dataManager = require('../data/DataManager');
const { sendResponse } = require('../util/responseHelper');

// Obtener todos los préstamos
exports.getAllLoans = (req, res) => {
  const loans = dataManager.getAllLoans();
  sendResponse(res, 200, 'Préstamos obtenidos correctamente', loans);
};

// Obtener un préstamo por ID
exports.getLoanById = (req, res) => {
  const loan = dataManager.getLoanById(req.params.id);
  if (!loan) {
    return sendResponse(res, 404, 'Préstamo no encontrado');
  }
  sendResponse(res, 200, 'Préstamo obtenido correctamente', loan);
};

// Crear un nuevo préstamo
exports.createLoan = (req, res) => {
  const result = dataManager.createLoan(req.body);
  if (!result.success) {
    return sendResponse(res, 400, result.message);
  }
  sendResponse(res, 201, 'Préstamo creado correctamente', result.data);
};

// Devolver un préstamo (marcar como devuelto)
exports.returnLoan = (req, res) => {
  const result = dataManager.returnLoan(req.params.id);
  if (!result.success) {
    return sendResponse(res, 404, result.message);
  }
  sendResponse(res, 200, 'Libro devuelto correctamente', result.data);
};

// Eliminar un préstamo
exports.deleteLoan = (req, res) => {
  const result = dataManager.deleteLoan(req.params.id);
  if (!result.success) {
    return sendResponse(res, 400, result.message);
  }
  sendResponse(res, 200, result.message);
};
