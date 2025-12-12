# Library Management API

REST API para el sistema de gestión de biblioteca. Esta API permite administrar autores, libros y préstamos.

## Tecnologías Utilizadas

- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **JavaScript** - Lenguaje de programación

## Instalación

```bash
# Clonar el repositorio
git clone <url-del-repositorio>

# Navegar al directorio
cd library-api

# Instalar dependencias
npm install

# Crear archivo .env basado en .env.example
cp .env.example .env

# Iniciar el servidor
npm start
```

## Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```
PORT=3000
NODE_ENV=development
```

## URL Base

**Local:** `http://localhost:3000`
**Producción:** (URL de tu servicio en la nube)

---

## Endpoints de la API

### 📋 Estructura de Respuesta

Todas las respuestas siguen este formato:

```json
{
  "responseCode": 200,
  "message": "Mensaje descriptivo",
  "data": {} // Opcional, contiene los datos solicitados
}
```

---

## 👤 Autores (Authors)

### 1. Obtener todos los autores
- **URL:** `/api/authors`
- **Método:** `GET`
- **Respuesta exitosa:**
```json
{
  "responseCode": 200,
  "message": "Autores obtenidos correctamente",
  "data": [
    {
      "id": 1,
      "nombre": "Gabriel García Márquez"
    },
    {
      "id": 2,
      "nombre": "Isabel Allende"
    }
  ]
}
```

### 2. Obtener un autor por ID
- **URL:** `/api/authors/:id`
- **Método:** `GET`
- **Parámetros URL:** `id` (número)
- **Ejemplo:** `/api/authors/1`
- **Respuesta exitosa:**
```json
{
  "responseCode": 200,
  "message": "Autor obtenido correctamente",
  "data": {
    "id": 1,
    "nombre": "Gabriel García Márquez"
  }
}
```
- **Respuesta error (404):**
```json
{
  "responseCode": 404,
  "message": "Autor no encontrado"
}
```

### 3. Crear un autor
- **URL:** `/api/authors`
- **Método:** `POST`
- **Body (JSON):**
```json
{
  "nombre": "Jorge Luis Borges"
}
```
- **Respuesta exitosa (201):**
```json
{
  "responseCode": 201,
  "message": "Autor creado correctamente",
  "data": {
    "id": 4,
    "nombre": "Jorge Luis Borges"
  }
}
```
- **Respuesta error (400):**
```json
{
  "responseCode": 400,
  "message": "El nombre del autor es requerido"
}
```

### 4. Actualizar un autor
- **URL:** `/api/authors/:id`
- **Método:** `PUT`
- **Parámetros URL:** `id` (número)
- **Body (JSON):**
```json
{
  "nombre": "Gabriel José de la Concordia García Márquez"
}
```
- **Respuesta exitosa:**
```json
{
  "responseCode": 200,
  "message": "Autor actualizado correctamente",
  "data": {
    "id": 1,
    "nombre": "Gabriel José de la Concordia García Márquez"
  }
}
```

### 5. Eliminar un autor
- **URL:** `/api/authors/:id`
- **Método:** `DELETE`
- **Parámetros URL:** `id` (número)
- **Respuesta exitosa:**
```json
{
  "responseCode": 200,
  "message": "Autor eliminado correctamente"
}
```
- **Respuesta error (400):**
```json
{
  "responseCode": 400,
  "message": "No se puede eliminar el autor porque tiene libros asociados"
}
```

---

## 📚 Libros (Books)

### 1. Obtener todos los libros
- **URL:** `/api/books`
- **Método:** `GET`
- **Respuesta exitosa:**
```json
{
  "responseCode": 200,
  "message": "Libros obtenidos correctamente",
  "data": [
    {
      "id": 1,
      "titulo": "Cien años de soledad",
      "autorId": 1,
      "disponible": true,
      "coverImageUrl": null,
      "autor": {
        "id": 1,
        "nombre": "Gabriel García Márquez"
      }
    },
    {
      "id": 2,
      "titulo": "El Aleph",
      "autorId": 3,
      "disponible": false,
      "coverImageUrl": "https://example.com/image.jpg",
      "autor": {
        "id": 3,
        "nombre": "Jorge Luis Borges"
      }
    }
  ]
}
```

### 2. Obtener un libro por ID
- **URL:** `/api/books/:id`
- **Método:** `GET`
- **Parámetros URL:** `id` (número)
- **Ejemplo:** `/api/books/1`
- **Respuesta exitosa:**
```json
{
  "responseCode": 200,
  "message": "Libro obtenido correctamente",
  "data": {
    "id": 1,
    "titulo": "Cien años de soledad",
    "autorId": 1,
    "disponible": true,
    "coverImageUrl": null,
    "autor": {
      "id": 1,
      "nombre": "Gabriel García Márquez"
    }
  }
}
```

### 3. Crear un libro
- **URL:** `/api/books`
- **Método:** `POST`
- **Body (JSON):**
```json
{
  "titulo": "Rayuela",
  "autorId": 5,
  "disponible": true,
  "coverImageUrl": "https://example.com/rayuela.jpg"
}
```
**Nota:** `disponible` y `coverImageUrl` son opcionales. Por defecto `disponible` es `true`.

- **Respuesta exitosa (201):**
```json
{
  "responseCode": 201,
  "message": "Libro creado correctamente",
  "data": {
    "id": 5,
    "titulo": "Rayuela",
    "autorId": 5,
    "disponible": true,
    "coverImageUrl": "https://example.com/rayuela.jpg",
    "autor": {
      "id": 5,
      "nombre": "Julio Cortázar"
    }
  }
}
```
- **Respuesta error (400):**
```json
{
  "responseCode": 400,
  "message": "El ID del autor es requerido"
}
```
```json
{
  "responseCode": 400,
  "message": "El autor especificado no existe"
}
```

### 4. Actualizar un libro
- **URL:** `/api/books/:id`
- **Método:** `PUT`
- **Parámetros URL:** `id` (número)
- **Body (JSON):** (Todos los campos son opcionales)
```json
{
  "titulo": "Cien años de soledad (Edición especial)",
  "autorId": 1,
  "disponible": false,
  "coverImageUrl": "https://example.com/nueva-imagen.jpg"
}
```
- **Respuesta exitosa:**
```json
{
  "responseCode": 200,
  "message": "Libro actualizado correctamente",
  "data": {
    "id": 1,
    "titulo": "Cien años de soledad (Edición especial)",
    "autorId": 1,
    "disponible": false,
    "coverImageUrl": "https://example.com/nueva-imagen.jpg",
    "autor": {
      "id": 1,
      "nombre": "Gabriel García Márquez"
    }
  }
}
```

### 5. Eliminar un libro
- **URL:** `/api/books/:id`
- **Método:** `DELETE`
- **Parámetros URL:** `id` (número)
- **Respuesta exitosa:**
```json
{
  "responseCode": 200,
  "message": "Libro eliminado correctamente"
}
```
- **Respuesta error (400):**
```json
{
  "responseCode": 400,
  "message": "No se puede eliminar el libro porque tiene préstamos activos"
}
```

---

## 📖 Préstamos (Loans)

### 1. Obtener todos los préstamos
- **URL:** `/api/loans`
- **Método:** `GET`
- **Respuesta exitosa:**
```json
{
  "responseCode": 200,
  "message": "Préstamos obtenidos correctamente",
  "data": [
    {
      "id": 1,
      "libroId": 2,
      "prestatario": "Juan Pérez",
      "fecha": "2024-01-15T00:00:00.000Z",
      "devuelto": false,
      "libro": {
        "id": 2,
        "titulo": "El Aleph",
        "autorId": 3,
        "disponible": false,
        "coverImageUrl": null,
        "autor": {
          "id": 3,
          "nombre": "Jorge Luis Borges"
        }
      }
    }
  ]
}
```

### 2. Obtener un préstamo por ID
- **URL:** `/api/loans/:id`
- **Método:** `GET`
- **Parámetros URL:** `id` (número)
- **Ejemplo:** `/api/loans/1`
- **Respuesta exitosa:**
```json
{
  "responseCode": 200,
  "message": "Préstamo obtenido correctamente",
  "data": {
    "id": 1,
    "libroId": 2,
    "prestatario": "Juan Pérez",
    "fecha": "2024-01-15T00:00:00.000Z",
    "devuelto": false,
    "libro": {
      "id": 2,
      "titulo": "El Aleph",
      "autorId": 3,
      "disponible": false,
      "coverImageUrl": null,
      "autor": {
        "id": 3,
        "nombre": "Jorge Luis Borges"
      }
    }
  }
}
```

### 3. Crear un préstamo
- **URL:** `/api/loans`
- **Método:** `POST`
- **Body (JSON):**
```json
{
  "libroId": 3,
  "prestatario": "María González",
  "fecha": "2024-01-20T10:30:00.000Z"
}
```
**Nota:** `fecha` es opcional. Si no se proporciona, se usa la fecha actual.

- **Respuesta exitosa (201):**
```json
{
  "responseCode": 201,
  "message": "Préstamo creado correctamente",
  "data": {
    "id": 2,
    "libroId": 3,
    "prestatario": "María González",
    "fecha": "2024-01-20T10:30:00.000Z",
    "devuelto": false,
    "libro": {
      "id": 3,
      "titulo": "La casa de los espíritus",
      "autorId": 2,
      "disponible": false,
      "coverImageUrl": null,
      "autor": {
        "id": 2,
        "nombre": "Isabel Allende"
      }
    }
  }
}
```
- **Respuesta error (400):**
```json
{
  "responseCode": 400,
  "message": "El libro no está disponible para préstamo"
}
```
```json
{
  "responseCode": 400,
  "message": "El libro especificado no existe"
}
```

### 4. Devolver un préstamo
- **URL:** `/api/loans/:id/return`
- **Método:** `PUT`
- **Parámetros URL:** `id` (número)
- **Body:** No requiere body
- **Respuesta exitosa:**
```json
{
  "responseCode": 200,
  "message": "Libro devuelto correctamente",
  "data": {
    "id": 1,
    "libroId": 2,
    "prestatario": "Juan Pérez",
    "fecha": "2024-01-15T00:00:00.000Z",
    "devuelto": true,
    "libro": {
      "id": 2,
      "titulo": "El Aleph",
      "autorId": 3,
      "disponible": true,
      "coverImageUrl": null,
      "autor": {
        "id": 3,
        "nombre": "Jorge Luis Borges"
      }
    }
  }
}
```
- **Respuesta error (400):**
```json
{
  "responseCode": 400,
  "message": "El préstamo ya fue devuelto"
}
```

### 5. Eliminar un préstamo
- **URL:** `/api/loans/:id`
- **Método:** `DELETE`
- **Parámetros URL:** `id` (número)
- **Respuesta exitosa:**
```json
{
  "responseCode": 200,
  "message": "Préstamo eliminado correctamente"
}
```

---

## 🧪 Probar la API con Postman

### Importar Colección

Puedes crear una colección en Postman con los siguientes requests:

#### Ejemplo 1: Crear un Autor
```
POST http://localhost:3000/api/authors
Headers: Content-Type: application/json
Body:
{
  "nombre": "Pablo Neruda"
}
```

#### Ejemplo 2: Crear un Libro
```
POST http://localhost:3000/api/books
Headers: Content-Type: application/json
Body:
{
  "titulo": "Veinte poemas de amor y una canción desesperada",
  "autorId": 1,
  "disponible": true
}
```

#### Ejemplo 3: Crear un Préstamo
```
POST http://localhost:3000/api/loans
Headers: Content-Type: application/json
Body:
{
  "libroId": 1,
  "prestatario": "Ana Martínez"
}
```

#### Ejemplo 4: Devolver un Libro
```
PUT http://localhost:3000/api/loans/1/return
Headers: Content-Type: application/json
```

---

## 📊 Códigos de Estado HTTP

| Código | Significado |
|--------|-------------|
| 200 | OK - Solicitud exitosa |
| 201 | Created - Recurso creado exitosamente |
| 400 | Bad Request - Error en los datos enviados |
| 404 | Not Found - Recurso no encontrado |
| 500 | Internal Server Error - Error del servidor |

---

## 🚀 Despliegue en la Nube

### Opciones de Despliegue

1. **Azure Web Services** (como la API del profesor)
2. **Heroku**
3. **Railway**
4. **Render**
5. **AWS (EC2, Elastic Beanstalk)**

### Pasos Generales para Desplegar

1. Crear cuenta en el servicio de tu elección
2. Crear un nuevo proyecto/app
3. Conectar tu repositorio de Git
4. Configurar las variables de entorno (PORT, NODE_ENV)
5. El servicio ejecutará `npm start` automáticamente
6. Obtener la URL pública de tu API

---

## 📝 Notas Importantes

1. **Persistencia:** Esta API usa almacenamiento en memoria. Los datos se pierden al reiniciar el servidor. Para producción, considera usar una base de datos (MongoDB, PostgreSQL, etc.).

2. **Validaciones:**
   - No se puede eliminar un autor que tiene libros asociados
   - No se puede eliminar un libro que tiene préstamos activos
   - No se puede crear un préstamo de un libro que no está disponible
   - Al crear un préstamo, el libro se marca automáticamente como no disponible
   - Al devolver un préstamo, el libro se marca automáticamente como disponible

3. **Datos Iniciales:** La API viene con datos de ejemplo precargados:
   - 3 autores
   - 4 libros

4. **IDs:** Los IDs se generan automáticamente de forma incremental.

---

## 📞 Contacto y Soporte

Para reportar problemas o sugerencias, contacta al desarrollador.

---

## 📄 Licencia

MIT
