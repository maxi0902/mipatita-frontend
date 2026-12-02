# MiPatita Shop 🐾 · Frontend (React)

Tienda de artículos para mascotas hecha con **React**. Consume la API REST en **Spring Boot** del repositorio [mipatita-backend](https://github.com/maxi0902/mipatita-backend), que guarda los datos en **SQLite**.

**Equipo:** Camila, Constanza, Maximiliano y Rodrigo · Fullstack II · Examen Final Transversal.

| Tecnología | Para qué se usa |
|---|---|
| **React 19** + **Vite** | La interfaz y el servidor de desarrollo |
| **React Router** | Las páginas, la ruta dinámica `/productos/:id` y las rutas protegidas |
| **React-Bootstrap** | Componentes responsivos: `Navbar`, `Card`, `Row`/`Col`, `Form`, `Table`, `Modal`, `Tabs` |
| **Axios** | Pide y manda datos a la API de Spring Boot (con el token JWT) |
| **Jest** + **Testing Library** | 49 pruebas unitarias |

---

## Cómo ejecutarlo

> Se necesita **Node.js 18+** y la API encendida.

1. Levantar la API (en la carpeta de `mipatita-backend`): `mvnw.cmd spring-boot:run` (Windows) o `./mvnw spring-boot:run`. Queda en `http://localhost:8080/api`.
2. Levantar el frontend (en esta carpeta):

```bash
npm install     # instala las dependencias (crea node_modules)
npm run dev     # abre http://localhost:5173
```

Los usuarios de prueba (uno ADMIN y uno CLIENTE) se crean solos al levantar la API; sus datos están en el README del backend. También se puede crear un cliente nuevo en `/registro`.

## Pruebas (Jest)

```bash
npm test                 # corre las 49 pruebas
npm run test:cobertura   # además muestra la cobertura (reporte en coverage/index.html)
```

| Archivo | Qué prueba |
|---|---|
| `carrito.spec.js` | Total, carrito inmutable, formato `$22.990` y `localStorage` |
| `validaciones.spec.js` | Reglas de correo, mensaje, contraseña, teléfono y producto |
| `api.spec.js` | El interceptor de Axios agrega `Authorization: Bearer` y lee los errores de Spring |
| `productosService.spec.js` | CRUD con **Axios simulado** (`jest.mock`) |
| `ProductoCard`, `Carrito`, `Navbar` | Props, eventos con `jest.fn()` y el estado del menú |
| `FormularioContacto`, `Login`, `Registro`, `MiCuenta`, `ProductoFormulario` | Formularios: errores, `is-invalid`, datos enviados y errores 400/401/409 de la API |
| `Productos`, `ProductoDetalle` | Servicio simulado con `jest.spyOn` y la ruta dinámica `/productos/:id` |
| `AuthContext`, `RutaProtegida`, `AdminPanel` | Token en `localStorage`, acceso por rol y eliminar con confirmación |
| `App.spec.jsx` | Flujo completo: ir a Productos, agregar y ver el contador del Navbar |

## Rutas

| Ruta | Quién entra | Página |
|---|---|---|
| `/`, `/productos`, `/nosotros`, `/contacto` | Todos | Páginas públicas |
| `/productos/:id` | Todos | **Ruta dinámica**: detalle de un producto |
| `/login`, `/registro` | Todos | Iniciar sesión y crear cuenta |
| `/mi-cuenta` | Con sesión | Ver y editar mis datos |
| `/admin` | Solo ADMIN | Tabla de productos y clientes |
| `/admin/productos/nuevo` | Solo ADMIN | Crear producto |
| `/admin/productos/:id/editar` | Solo ADMIN | Editar producto |

Sin sesión, una ruta privada manda a `/login`; un CLIENTE que escribe `/admin` llega a `/no-autorizado`. La API también revisa el token y el rol, así que la protección es doble.

## Estructura

```
src/
├── components/            Atomic Design
│   ├── atoms/             Precio, Cargando
│   ├── molecules/         ProductoCard, TarjetaIntegrante, CampoFormulario
│   └── organisms/         Navbar, Footer, Carrito, SeccionProductos, FormularioContacto
├── context/AuthContext.jsx   la sesión (usuario y token) para toda la app
├── routes/RutaProtegida.jsx  bloquea páginas por sesión y por rol
├── pages/                 Inicio, Productos, ProductoDetalle, Login, Registro, MiCuenta...
│   └── admin/             AdminPanel, ProductoFormulario
├── services/              api.js (Axios), productosService, authService, usuariosService
├── utils/                 carrito.js, validaciones.js, sesion.js
├── tests/                 las 49 pruebas (*.spec.js / *.spec.jsx)
├── App.jsx                rutas + estado del carrito
└── main.jsx               monta React con BrowserRouter y AuthProvider
```

## Flujo de trabajo en Git

- `main`: versión entregable. `develop`: integración.
- Cada cambio se hace en una rama (`feature/...`, `test/...`, `docs/...`), se sube y entra a `develop` con un **Pull Request**. Al final, `develop` entra a `main` con un PR de entrega.

## Entrega (.zip)

Comprimir la carpeta **sin** `node_modules`, `coverage` ni `dist` (se vuelven a crear con `npm install`, `npm run test:cobertura` y `npm run build`).
