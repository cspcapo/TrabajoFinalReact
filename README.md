# 🛒 Tienda GreenNet

Aplicación de e-commerce desarrollada como **Trabajo Final** del curso de React JS (Talento Tech).

Permite explorar productos, filtrarlos, ver su detalle, agregarlos a un carrito y —si el usuario se autentica— administrar el catálogo completo mediante un CRUD conectado a Firebase Firestore.

---

## 🚀 Tecnologías

- **React 19** + **Vite** (build tool)
- **React Router DOM** (navegación SPA)
- **Context API** (carrito y autenticación)
- **Firebase** (Firestore + Authentication)
- **CSS Modules** (estilos por componente)
- **ESLint** (linter)

---

## 📦 Instalación y ejecución

### 1. Clonar el repositorio

git clone https://github.com/cspcapo/TrabajoFinalReact.git
cd TrabajoFinalReact

### 2. Instalar dependencias

npm install

### 3. Configurar Firebase

El proyecto necesita una base de datos Firestore y Authentication habilitados.

1. Creá un proyecto en Firebase Console (https://console.firebase.google.com/).
2. Habilitá **Firestore Database** (modo producción o prueba).
3. Habilitá **Authentication → Sign-in method → Email/Password**.
4. Copiá tus credenciales y pegalas en `src/firestore/config.js`:

const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_PROYECTO.firebaseapp.com",
  projectId: "TU_PROYECTO",
  storageBucket: "TU_PROYECTO.firebasestorage.app",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID"
};

5. Configurá las **reglas de Firestore**:

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /productos/{productoId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /equipo/{miembroId} {
      allow read: if true;
      allow write: if false;
    }
  }
}

### 4. Correr en desarrollo

npm run dev

Abrí http://localhost:5173

### 5. Compilar para producción

npm run build

Genera la carpeta `dist/` lista para deployar (por ejemplo, en Netlify).

---

## 🧭 Cómo usar la aplicación

### 🌐 Zonas públicas (sin login)

| Ruta | Qué hace |
|---|---|
| **`/inicio`** | Muestra los productos marcados como **oferta**. |
| **`/productos`** | Catálogo completo de productos. |
| **`/producto/:id`** | Detalle de un producto (imagen, descripción, precio, stock). |
| **`/nosotros`** | Página del equipo (lee datos desde Firestore). |
| **`/carrito`** | Carrito de compras con totales, cantidades y opción de vaciar. |
| **`/login`** | Inicio de sesión con email y contraseña. |
| **`/registro`** | Crear una cuenta nueva. |

#### 🛒 Flujo de compra

1. Entrá a **`/productos`** o **`/inicio`**.
2. En cada tarjeta, ajustá la cantidad con los botones `-` / `+`.
3. Hacé click en **"Agregar al Carrito"**.
4. El ícono del carrito en el header muestra el total de unidades (badge rojo).
5. Andá a **`/carrito`** para ver el detalle y los totales.
6. Podés **eliminar ítems** o **vaciar el carrito** completo.

---

### 🔐 Zonas privadas (requiere login)

Para acceder a la gestión del catálogo, primero creá una cuenta:

1. Andá a **`/registro`**.
2. Ingresá un email y una contraseña (mínimo 6 caracteres).
3. Serás redirigido a `/inicio` con tu sesión iniciada.

Una vez logueado:

| Ruta | Qué hace |
|---|---|
| **`/gestion`** | Panel de administración del catálogo. |

#### 🛠️ Panel de gestión (`/gestion`)

Desde acá podés:

- **Crear** un producto nuevo (formulario arriba).
- **Editar** un producto existente (botón "Editar" → prellena el formulario).
- **Eliminar** un producto (botón "Eliminar" → pide confirmación).
- **Cancelar** una edición en curso.

Las operaciones se reflejan **al instante** en la lista y en Firestore.

> ⚠️ Si no estás logueado, la app te redirige automáticamente a `/login`.

#### 🚪 Cerrar sesión

En el header, al lado de tu email, hacé click en **"Cerrar sesión"**.

---

## 🗂️ Estructura del proyecto

src/
├── componentes/
│   ├── Carrito/              → carrito de compras
│   ├── Context/              → AuthContext y CarritoContext (Context API)
│   ├── EquipoContainer/      → página "Nosotros"
│   ├── FormularioProducto/   → formulario reutilizable (crear/editar)
│   ├── Gestion/              → panel CRUD
│   ├── Header/               → header con navegación y login/logout
│   ├── Footer/               → pie de página
│   ├── Item/                 → tarjeta individual de producto
│   ├── Itemdetalle/          → detalle de un producto
│   ├── ItemList/             → grid de tarjetas
│   ├── ItemListContainer/    → carga de productos + filtros
│   ├── Layout/               → layout con header, outlet y footer
│   ├── ListadoProductos/     → tabla de productos (admin)
│   ├── Login/                → formulario de login
│   ├── Registro/             → formulario de registro
│   └── RutaProtegida/        → wrapper de rutas privadas
├── firestore/
│   └── config.js             → inicialización de Firebase
├── services/
│   ├── equipoService.js      → lectura del equipo
│   └── productosService.js   → CRUD de productos
├── App.jsx                   → rutas principales
├── main.jsx                  → entry point
└── index.css                 → estilos globales

---

## 🧪 Scripts disponibles

| Comando | Qué hace |
|---|---|
| `npm run dev` | Levanta el servidor de desarrollo (Vite). |
| `npm run build` | Compila para producción en `dist/`. |
| `npm run preview` | Previsualiza el build de producción. |
| `npm run lint` | Ejecuta ESLint. |

---

## 🔐 Seguridad

- **Las rutas privadas** están protegidas por `RutaProtegida`, que redirige a `/login` si no hay sesión activa.
- **Las reglas de Firestore** exigen `request.auth != null` para cualquier escritura en `productos`.
- **Las contraseñas** nunca se almacenan en el frontend; Firebase Auth las gestiona.

> ⚠️ **Importante**: no subas credenciales sensibles (como `serviceAccountKey.json`) al repositorio. La `apiKey` pública de Firebase **no es secreta**, pero se recomienda moverla a variables de entorno en producción.

---

## 🌐 Deploy

El proyecto está configurado para **Netlify** con `netlify.toml`:

[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

El bloque `redirects` es clave para que React Router funcione al refrescar rutas (ej. `/productos` o `/gestion`).

---

## ✨ Funcionalidades destacadas

- ✅ Catálogo de productos desde **Firestore**.
- ✅ Filtro de **ofertas** en `/inicio`.
- ✅ **Detalle** de producto con `useParams`.
- ✅ **Carrito** con Context API (agregar, eliminar, vaciar).
- ✅ **Autenticación** con Firebase (registro, login, logout).
- ✅ **CRUD completo** de productos (crear, leer, editar, eliminar).
- ✅ **Rutas protegidas** para la zona admin.
- ✅ **Diseño responsive** (mobile / tablet / desktop).
- ✅ **Header dinámico** (muestra email + logout si hay sesión).

---

## 👨‍💻 Autor

**Christian Popoff**
Trabajo Final React — Talento Tech
https://github.com/cspcapo/TrabajoFinalReact

---

## 📄 Licencia

Este proyecto fue desarrollado con fines educativos para el curso de React JS de Talento Tech.