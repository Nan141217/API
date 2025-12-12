class User {
  constructor(id, username, password, name, lastname, email, isActive = true) {
    this.id = id;
    this.username = username;
    this.password = password;
    this.name = name;
    this.lastname = lastname;
    this.email = email;
    this.isActive = isActive;
  }

  // Validar que el usuario tenga los campos requeridos
  static validate(user) {
    if (!user.username || user.username.trim() === '') {
      return { valid: false, message: 'El username es requerido' };
    }
    if (!user.password || user.password.trim() === '') {
      return { valid: false, message: 'El password es requerido' };
    }
    if (!user.name || user.name.trim() === '') {
      return { valid: false, message: 'El nombre es requerido' };
    }
    if (!user.email || user.email.trim() === '') {
      return { valid: false, message: 'El email es requerido' };
    }
    return { valid: true };
  }

  // Crear un usuario sin exponer la contraseña
  static toSafeObject(user) {
    return {
      id: user.id,
      username: user.username,
      name: user.name,
      lastname: user.lastname,
      email: user.email,
      isActive: user.isActive
    };
  }

  static fromObject(obj) {
    return new User(
      obj.id,
      obj.username,
      obj.password,
      obj.name,
      obj.lastname || '',
      obj.email,
      obj.isActive !== undefined ? obj.isActive : true
    );
  }
}

module.exports = User;
