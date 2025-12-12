const Author = require('../models/Author');
const Book = require('../models/Book');
const Loan = require('../models/Loan');
const User = require('../models/User');
const jsonStorage = require('./JsonStorage');

class DataManager {
  constructor() {
    // Intentar cargar datos desde archivos JSON
    const savedData = jsonStorage.readAll();

    // Si hay datos guardados, usarlos
    if (savedData.authors.length > 0 || savedData.books.length > 0 ||
        savedData.loans.length > 0 || savedData.users.length > 0) {
      this.authors = savedData.authors;
      this.books = savedData.books;
      this.loans = savedData.loans;
      this.users = savedData.users;
      this.authorIdCounter = savedData.counters.authorIdCounter;
      this.bookIdCounter = savedData.counters.bookIdCounter;
      this.loanIdCounter = savedData.counters.loanIdCounter;
      this.userIdCounter = savedData.counters.userIdCounter;
      console.log('✅ Datos cargados desde archivos JSON');
    } else {
      // Si no hay datos guardados, inicializar con datos de ejemplo
      this.authors = [];
      this.books = [];
      this.loans = [];
      this.users = [];
      this.authorIdCounter = 1;
      this.bookIdCounter = 1;
      this.loanIdCounter = 1;
      this.userIdCounter = 1;
      this.initializeSampleData();
      this.save();
      console.log('✅ Datos de ejemplo inicializados y guardados');
    }
  }

  // Guardar todos los datos en archivos JSON
  save() {
    jsonStorage.writeAll({
      authors: this.authors,
      books: this.books,
      loans: this.loans,
      users: this.users,
      authorIdCounter: this.authorIdCounter,
      bookIdCounter: this.bookIdCounter,
      loanIdCounter: this.loanIdCounter,
      userIdCounter: this.userIdCounter
    });
  }

  initializeSampleData() {
    // Usuarios de ejemplo (como en la API del profesor)
    this.users.push(new User(
      this.userIdCounter++,
      'estudiante',
      '123',
      'Juan',
      'Pérez',
      'estudiante@library.com',
      true
    ));
    this.users.push(new User(
      this.userIdCounter++,
      'admin',
      'admin123',
      'Admin',
      'Sistema',
      'admin@library.com',
      true
    ));

    // Autores de ejemplo
    this.authors.push(new Author(this.authorIdCounter++, 'Gabriel García Márquez'));
    this.authors.push(new Author(this.authorIdCounter++, 'Isabel Allende'));
    this.authors.push(new Author(this.authorIdCounter++, 'Jorge Luis Borges'));

    // Libros de ejemplo
    this.books.push(new Book(this.bookIdCounter++, 'Cien años de soledad', 1, true));
    this.books.push(new Book(this.bookIdCounter++, 'El amor en los tiempos del cólera', 1, true));
    this.books.push(new Book(this.bookIdCounter++, 'La casa de los espíritus', 2, true));
    this.books.push(new Book(this.bookIdCounter++, 'El Aleph', 3, false));
  }

  // ========== AUTORES ==========

  getAllAuthors() {
    return this.authors;
  }

  getAuthorById(id) {
    return this.authors.find(author => author.id === parseInt(id));
  }

  createAuthor(authorData) {
    const validation = Author.validate(authorData);
    if (!validation.valid) {
      return { success: false, message: validation.message };
    }

    const newAuthor = new Author(this.authorIdCounter++, authorData.nombre);
    this.authors.push(newAuthor);
    this.save();
    return { success: true, data: newAuthor };
  }

  updateAuthor(id, authorData) {
    const index = this.authors.findIndex(author => author.id === parseInt(id));
    if (index === -1) {
      return { success: false, message: 'Autor no encontrado' };
    }

    const validation = Author.validate(authorData);
    if (!validation.valid) {
      return { success: false, message: validation.message };
    }

    this.authors[index].nombre = authorData.nombre;
    this.save();
    return { success: true, data: this.authors[index] };
  }

  deleteAuthor(id) {
    const index = this.authors.findIndex(author => author.id === parseInt(id));
    if (index === -1) {
      return { success: false, message: 'Autor no encontrado' };
    }

    // Verificar si hay libros asociados
    const hasBooks = this.books.some(book => book.autorId === parseInt(id));
    if (hasBooks) {
      return { success: false, message: 'No se puede eliminar el autor porque tiene libros asociados' };
    }

    this.authors.splice(index, 1);
    this.save();
    return { success: true, message: 'Autor eliminado correctamente' };
  }

  // ========== LIBROS ==========

  getAllBooks() {
    return this.books.map(book => {
      const author = this.getAuthorById(book.autorId);
      return {
        ...book,
        autor: author || null
      };
    });
  }

  getBookById(id) {
    const book = this.books.find(book => book.id === parseInt(id));
    if (!book) return null;

    const author = this.getAuthorById(book.autorId);
    return {
      ...book,
      autor: author || null
    };
  }

  createBook(bookData) {
    const validation = Book.validate(bookData);
    if (!validation.valid) {
      return { success: false, message: validation.message };
    }

    // Verificar que el autor exista
    const author = this.getAuthorById(bookData.autorId);
    if (!author) {
      return { success: false, message: 'El autor especificado no existe' };
    }

    const newBook = new Book(
      this.bookIdCounter++,
      bookData.titulo,
      bookData.autorId,
      bookData.disponible !== undefined ? bookData.disponible : true,
      bookData.coverImageUrl || null
    );
    this.books.push(newBook);
    this.save();

    return {
      success: true,
      data: {
        ...newBook,
        autor: author
      }
    };
  }

  updateBook(id, bookData) {
    const index = this.books.findIndex(book => book.id === parseInt(id));
    if (index === -1) {
      return { success: false, message: 'Libro no encontrado' };
    }

    // Si se actualiza el autor, verificar que exista
    if (bookData.autorId) {
      const author = this.getAuthorById(bookData.autorId);
      if (!author) {
        return { success: false, message: 'El autor especificado no existe' };
      }
    }

    if (bookData.titulo) this.books[index].titulo = bookData.titulo;
    if (bookData.autorId) this.books[index].autorId = bookData.autorId;
    if (bookData.disponible !== undefined) this.books[index].disponible = bookData.disponible;
    if (bookData.coverImageUrl !== undefined) this.books[index].coverImageUrl = bookData.coverImageUrl;

    this.save();
    const author = this.getAuthorById(this.books[index].autorId);
    return {
      success: true,
      data: {
        ...this.books[index],
        autor: author
      }
    };
  }

  deleteBook(id) {
    const index = this.books.findIndex(book => book.id === parseInt(id));
    if (index === -1) {
      return { success: false, message: 'Libro no encontrado' };
    }

    // Verificar si hay préstamos activos
    const hasActiveLoans = this.loans.some(loan => loan.libroId === parseInt(id) && !loan.devuelto);
    if (hasActiveLoans) {
      return { success: false, message: 'No se puede eliminar el libro porque tiene préstamos activos' };
    }

    this.books.splice(index, 1);
    this.save();
    return { success: true, message: 'Libro eliminado correctamente' };
  }

  // ========== PRÉSTAMOS ==========

  getAllLoans() {
    return this.loans.map(loan => {
      const book = this.getBookById(loan.libroId);
      return {
        ...loan,
        libro: book || null
      };
    });
  }

  getLoanById(id) {
    const loan = this.loans.find(loan => loan.id === parseInt(id));
    if (!loan) return null;

    const book = this.getBookById(loan.libroId);
    return {
      ...loan,
      libro: book || null
    };
  }

  createLoan(loanData) {
    const validation = Loan.validate(loanData);
    if (!validation.valid) {
      return { success: false, message: validation.message };
    }

    // Verificar que el libro exista
    const book = this.getBookById(loanData.libroId);
    if (!book) {
      return { success: false, message: 'El libro especificado no existe' };
    }

    // Verificar que el libro esté disponible
    if (!book.disponible) {
      return { success: false, message: 'El libro no está disponible para préstamo' };
    }

    const newLoan = new Loan(
      this.loanIdCounter++,
      loanData.libroId,
      loanData.prestatario,
      loanData.fecha ? new Date(loanData.fecha) : new Date(),
      false
    );
    this.loans.push(newLoan);

    // Marcar el libro como no disponible
    const bookIndex = this.books.findIndex(b => b.id === parseInt(loanData.libroId));
    this.books[bookIndex].disponible = false;

    this.save();
    return {
      success: true,
      data: {
        ...newLoan,
        libro: this.getBookById(newLoan.libroId)
      }
    };
  }

  returnLoan(id) {
    const index = this.loans.findIndex(loan => loan.id === parseInt(id));
    if (index === -1) {
      return { success: false, message: 'Préstamo no encontrado' };
    }

    if (this.loans[index].devuelto) {
      return { success: false, message: 'El préstamo ya fue devuelto' };
    }

    this.loans[index].devuelto = true;

    // Marcar el libro como disponible
    const bookIndex = this.books.findIndex(b => b.id === this.loans[index].libroId);
    if (bookIndex !== -1) {
      this.books[bookIndex].disponible = true;
    }

    this.save();
    return {
      success: true,
      data: {
        ...this.loans[index],
        libro: this.getBookById(this.loans[index].libroId)
      }
    };
  }

  deleteLoan(id) {
    const index = this.loans.findIndex(loan => loan.id === parseInt(id));
    if (index === -1) {
      return { success: false, message: 'Préstamo no encontrado' };
    }

    const loan = this.loans[index];

    // Si el préstamo no fue devuelto, marcar el libro como disponible
    if (!loan.devuelto) {
      const bookIndex = this.books.findIndex(b => b.id === loan.libroId);
      if (bookIndex !== -1) {
        this.books[bookIndex].disponible = true;
      }
    }

    this.loans.splice(index, 1);
    this.save();
    return { success: true, message: 'Préstamo eliminado correctamente' };
  }

  // ========== USUARIOS ==========

  getAllUsers() {
    // Retornar usuarios sin la contraseña
    return this.users.map(user => User.toSafeObject(user));
  }

  getUserById(id) {
    return this.users.find(user => user.id === parseInt(id));
  }

  getUserByUsername(username) {
    return this.users.find(user => user.username === username);
  }

  authenticateUser(username, password) {
    const user = this.users.find(u => u.username === username && u.password === password);
    if (!user) {
      return { success: false, message: 'Usuario o contraseña incorrectos' };
    }
    if (!user.isActive) {
      return { success: false, message: 'Usuario inactivo' };
    }
    return { success: true, data: User.toSafeObject(user) };
  }

  registerUser(userData) {
    const validation = User.validate(userData);
    if (!validation.valid) {
      return { success: false, message: validation.message };
    }

    // Verificar si el username ya existe
    const existingUser = this.getUserByUsername(userData.username);
    if (existingUser) {
      return { success: false, message: 'El username ya existe' };
    }

    const newUser = new User(
      this.userIdCounter++,
      userData.username,
      userData.password,
      userData.name,
      userData.lastname || '',
      userData.email,
      true
    );
    this.users.push(newUser);
    this.save();
    return { success: true, data: User.toSafeObject(newUser) };
  }

  updateUser(id, userData) {
    const index = this.users.findIndex(user => user.id === parseInt(id));
    if (index === -1) {
      return { success: false, message: 'Usuario no encontrado' };
    }

    if (userData.name) this.users[index].name = userData.name;
    if (userData.lastname !== undefined) this.users[index].lastname = userData.lastname;
    if (userData.email) this.users[index].email = userData.email;
    if (userData.isActive !== undefined) this.users[index].isActive = userData.isActive;

    this.save();
    return { success: true, data: User.toSafeObject(this.users[index]) };
  }

  deleteUser(id) {
    const index = this.users.findIndex(user => user.id === parseInt(id));
    if (index === -1) {
      return { success: false, message: 'Usuario no encontrado' };
    }

    this.users.splice(index, 1);
    this.save();
    return { success: true, message: 'Usuario eliminado correctamente' };
  }
}

// Singleton instance
const dataManager = new DataManager();

module.exports = dataManager;
