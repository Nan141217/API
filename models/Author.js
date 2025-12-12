class Author {
  constructor(id, nombre) {
    this.id = id;
    this.nombre = nombre;
  }

  // Validar que el autor tenga los campos requeridos
  static validate(author) {
    if (!author.nombre || author.nombre.trim() === '') {
      return { valid: false, message: 'El nombre del autor es requerido' };
    }
    return { valid: true };
  }

  // Crear un autor desde un objeto
  static fromObject(obj) {
    return new Author(obj.id, obj.nombre);
  }
}

module.exports = Author;
