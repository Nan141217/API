class Book {
  constructor(id, titulo, autorId, disponible = true, coverImageUrl = null) {
    this.id = id;
    this.titulo = titulo;
    this.autorId = autorId; // Referencia al ID del autor
    this.disponible = disponible;
    this.coverImageUrl = coverImageUrl; // URL de la imagen en lugar de Bitmap
  }

  // Validar que el libro tenga los campos requeridos
  static validate(book) {
    if (!book.titulo || book.titulo.trim() === '') {
      return { valid: false, message: 'El título del libro es requerido' };
    }
    if (!book.autorId) {
      return { valid: false, message: 'El ID del autor es requerido' };
    }
    return { valid: true };
  }

  // Crear un libro desde un objeto
  static fromObject(obj) {
    return new Book(
      obj.id,
      obj.titulo,
      obj.autorId,
      obj.disponible !== undefined ? obj.disponible : true,
      obj.coverImageUrl || null
    );
  }
}

module.exports = Book;
