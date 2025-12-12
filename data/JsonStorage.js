const fs = require('fs');
const path = require('path');

class JsonStorage {
  constructor() {
    this.dataDir = path.join(__dirname, 'storage');
    this.files = {
      authors: path.join(this.dataDir, 'authors.json'),
      books: path.join(this.dataDir, 'books.json'),
      loans: path.join(this.dataDir, 'loans.json'),
      users: path.join(this.dataDir, 'users.json'),
      counters: path.join(this.dataDir, 'counters.json')
    };

    // Crear directorio si no existe
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
    }
  }

  // Leer datos de un archivo
  read(key) {
    try {
      const filePath = this.files[key];
      if (fs.existsSync(filePath)) {
        const data = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(data);
      }
      return null;
    } catch (error) {
      console.error(`Error leyendo ${key}:`, error.message);
      return null;
    }
  }

  // Escribir datos a un archivo
  write(key, data) {
    try {
      const filePath = this.files[key];
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
      return true;
    } catch (error) {
      console.error(`Error escribiendo ${key}:`, error.message);
      return false;
    }
  }

  // Leer todos los datos
  readAll() {
    return {
      authors: this.read('authors') || [],
      books: this.read('books') || [],
      loans: this.read('loans') || [],
      users: this.read('users') || [],
      counters: this.read('counters') || {
        authorIdCounter: 1,
        bookIdCounter: 1,
        loanIdCounter: 1,
        userIdCounter: 1
      }
    };
  }

  // Guardar todos los datos
  writeAll(data) {
    this.write('authors', data.authors);
    this.write('books', data.books);
    this.write('loans', data.loans);
    this.write('users', data.users);
    this.write('counters', {
      authorIdCounter: data.authorIdCounter,
      bookIdCounter: data.bookIdCounter,
      loanIdCounter: data.loanIdCounter,
      userIdCounter: data.userIdCounter
    });
  }
}

module.exports = new JsonStorage();
