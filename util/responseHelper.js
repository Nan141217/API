// Función helper para enviar respuestas consistentes
exports.sendResponse = (res, statusCode, message, data = null) => {
  const response = {
    responseCode: statusCode,
    message: message
  };

  if (data !== null) {
    response.data = data;
  }

  res.status(statusCode).json(response);
};
