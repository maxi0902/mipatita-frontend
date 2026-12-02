// =====================================================
// Validaciones de los formularios (contacto, login, registro,
// mi cuenta y productos).
// Cada funcion recibe lo que escribio el usuario y devuelve:
//   - un texto con el error, si algo esta mal
//   - "" (texto vacio) si esta todo bien
// Son las mismas reglas que revisa Spring Boot en el servidor.
// =====================================================

// Nombre: obligatorio y con un maximo de caracteres (100 si no se indica)
export function validarNombre(nombre, maximo = 100) {
  const valor = nombre.trim();

  if (valor === '') {
    return 'El nombre es obligatorio.';
  }
  if (valor.length > maximo) {
    return 'El nombre no puede tener más de ' + maximo + ' caracteres.';
  }
  return '';
}

// Correo: obligatorio, maximo 100 caracteres y solo algunos dominios
export function validarCorreo(correo) {
  const valor = correo.trim().toLowerCase();

  if (valor === '') {
    return 'El correo es obligatorio.';
  }
  if (valor.length > 100) {
    return 'El correo no puede tener más de 100 caracteres.';
  }
  if (valor.indexOf('@') < 1) {
    return 'Escribe un correo válido, por ejemplo: nombre@duoc.cl';
  }
  if (!valor.endsWith('@duoc.cl') && !valor.endsWith('@profesor.duoc.cl') && !valor.endsWith('@gmail.com')) {
    return 'Solo se aceptan correos @duoc.cl, @profesor.duoc.cl o @gmail.com';
  }
  return '';
}

// Tipo de mascota: obligatorio
// (en la version HTML esta funcion se llamaba pero no existia, por eso el formulario fallaba)
export function validarMascota(mascota) {
  const valor = mascota.trim();

  if (valor === '') {
    return 'Selecciona o escribe el tipo de mascota.';
  }
  if (valor.length > 50) {
    return 'El tipo de mascota no puede tener más de 50 caracteres.';
  }
  return '';
}

// Mensaje: obligatorio y maximo 500 caracteres
export function validarMensaje(mensaje) {
  const valor = mensaje.trim();

  if (valor === '') {
    return 'Escribe tu mensaje.';
  }
  if (valor.length > 500) {
    return 'El mensaje no puede tener más de 500 caracteres.';
  }
  return '';
}

// Revisa un objeto de errores { campo: "mensaje" } y dice si queda alguno.
// Sirve para todos los formularios: si devuelve true, no se envia nada.
export function hayErrores(errores) {
  return Object.values(errores).some((error) => error !== '');
}

// ---------- Cuentas de usuario (login, registro y mi cuenta) ----------

// Campo obligatorio generico (por ejemplo, la contrasena del login)
export function validarObligatorio(valor, mensaje) {
  if (valor.trim() === '') {
    return mensaje;
  }
  return '';
}

// Correo de una cuenta: cualquier dominio, pero con formato nombre@dominio.cl
export function validarCorreoCuenta(correo) {
  const valor = correo.trim();

  if (valor === '') {
    return 'El correo es obligatorio.';
  }
  if (valor.length > 100) {
    return 'El correo no puede tener más de 100 caracteres.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor)) {
    return 'Escribe un correo válido, por ejemplo: nombre@correo.cl';
  }
  return '';
}

// Contrasena nueva: entre 8 y 64 caracteres, con letras y numeros
export function validarPassword(password) {
  if (password === '') {
    return 'La contraseña es obligatoria.';
  }
  if (password.length < 8) {
    return 'La contraseña debe tener al menos 8 caracteres.';
  }
  if (password.length > 64) {
    return 'La contraseña no puede tener más de 64 caracteres.';
  }
  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    return 'La contraseña debe tener letras y números.';
  }
  return '';
}

// Repetir contrasena: tiene que ser igual a la primera
export function validarConfirmacion(password, confirmacion) {
  if (confirmacion === '') {
    return 'Repite la contraseña.';
  }
  if (password !== confirmacion) {
    return 'Las contraseñas no coinciden.';
  }
  return '';
}

// Telefono: es opcional, pero si se escribe debe tener entre 8 y 15 numeros
export function validarTelefono(telefono) {
  const valor = telefono.trim();

  if (valor === '') {
    return '';
  }
  if (!/^\+?[0-9 ]{8,15}$/.test(valor)) {
    return 'El teléfono debe tener entre 8 y 15 números (puede empezar con +).';
  }
  return '';
}

// Direccion: opcional, maximo 150 caracteres
export function validarDireccion(direccion) {
  if (direccion.trim().length > 150) {
    return 'La dirección no puede tener más de 150 caracteres.';
  }
  return '';
}

// ---------- Productos (formulario del panel de administracion) ----------

// Revisa TODOS los campos de un producto y devuelve un objeto con el error de cada uno.
// El precio llega como texto desde el <input>, por eso se convierte a numero.
export function validarProducto(producto) {
  const errores = { nombre: '', categoria: '', descripcion: '', precio: '', imagen: '', seccion: '' };

  const nombre = producto.nombre.trim();
  if (nombre === '') {
    errores.nombre = 'El nombre es obligatorio.';
  } else if (nombre.length > 100) {
    errores.nombre = 'El nombre no puede tener más de 100 caracteres.';
  }

  const categoria = producto.categoria.trim();
  if (categoria === '') {
    errores.categoria = 'La categoría es obligatoria.';
  } else if (categoria.length > 60) {
    errores.categoria = 'La categoría no puede tener más de 60 caracteres.';
  }

  const descripcion = producto.descripcion.trim();
  if (descripcion === '') {
    errores.descripcion = 'La descripción es obligatoria.';
  } else if (descripcion.length > 500) {
    errores.descripcion = 'La descripción no puede tener más de 500 caracteres.';
  }

  const precioTexto = String(producto.precio).trim();
  const precio = Number(precioTexto);
  if (precioTexto === '') {
    errores.precio = 'El precio es obligatorio.';
  } else if (!Number.isInteger(precio) || precio <= 0) {
    errores.precio = 'El precio debe ser un número entero mayor que 0.';
  } else if (precio > 9999999) {
    errores.precio = 'El precio no puede ser mayor a $9.999.999.';
  }

  const imagen = producto.imagen.trim();
  if (imagen === '') {
    errores.imagen = 'La imagen es obligatoria.';
  } else if (!imagen.startsWith('/') && !imagen.startsWith('http')) {
    errores.imagen = 'Escribe una ruta (/assets/...) o una dirección web (https://...).';
  }

  if (producto.seccion !== 'cachorros' && producto.seccion !== 'adultos') {
    errores.seccion = 'Elige una sección.';
  }

  return errores;
}
