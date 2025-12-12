const dataManager = require('../data/DataManager');
const { sendResponse } = require('../util/responseHelper');

// Autenticar usuario (POST /users/auth)
exports.authenticateUser = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return sendResponse(res, 400, 'Username y password son requeridos');
  }

  const result = dataManager.authenticateUser(username, password);
  if (!result.success) {
    return sendResponse(res, 401, result.message);
  }

  sendResponse(res, 200, 'Action executed sucessfully.', result.data);
};

// Registrar nuevo usuario
exports.registerUser = (req, res) => {
  const result = dataManager.registerUser(req.body);
  if (!result.success) {
    return sendResponse(res, 400, result.message);
  }
  sendResponse(res, 201, 'Usuario registrado correctamente', result.data);
};

// Obtener todos los usuarios
exports.getAllUsers = (req, res) => {
  const users = dataManager.getAllUsers();
  sendResponse(res, 200, 'Usuarios obtenidos correctamente', users);
};

// Obtener un usuario por ID
exports.getUserById = (req, res) => {
  const user = dataManager.getUserById(req.params.id);
  if (!user) {
    return sendResponse(res, 404, 'Usuario no encontrado');
  }
  sendResponse(res, 200, 'Usuario obtenido correctamente', user);
};

// Actualizar un usuario
exports.updateUser = (req, res) => {
  const result = dataManager.updateUser(req.params.id, req.body);
  if (!result.success) {
    return sendResponse(res, 404, result.message);
  }
  sendResponse(res, 200, 'Usuario actualizado correctamente', result.data);
};

// Eliminar un usuario
exports.deleteUser = (req, res) => {
  const result = dataManager.deleteUser(req.params.id);
  if (!result.success) {
    return sendResponse(res, 400, result.message);
  }
  sendResponse(res, 200, result.message);
};
