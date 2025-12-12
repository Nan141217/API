class Loan {
  constructor(id, libroId, prestatario, fecha = new Date(), devuelto = false) {
    this.id = id;
    this.libroId = libroId; // Referencia al ID del libro
    this.prestatario = prestatario;
    this.fecha = fecha;
    this.devuelto = devuelto;
  }

  // Validar que el préstamo tenga los campos requeridos
  static validate(loan) {
    if (!loan.libroId) {
      return { valid: false, message: 'El ID del libro es requerido' };
    }
    if (!loan.prestatario || loan.prestatario.trim() === '') {
      return { valid: false, message: 'El nombre del prestatario es requerido' };
    }
    return { valid: true };
  }

  // Crear un préstamo desde un objeto
  static fromObject(obj) {
    return new Loan(
      obj.id,
      obj.libroId,
      obj.prestatario,
      obj.fecha ? new Date(obj.fecha) : new Date(),
      obj.devuelto || false
    );
  }
}

module.exports = Loan;
