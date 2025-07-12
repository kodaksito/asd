# MERN Stack Todo List Application

Una aplicación completa de lista de tareas construida con el stack MERN (MongoDB, Express.js, React, Node.js).

## 🚀 Características

- ✅ Crear, leer, actualizar y eliminar tareas (CRUD completo)
- ✅ Marcar tareas como completadas/incompletas
- ✅ Establecer prioridades (Alta, Media, Baja)
- ✅ Agregar descripciones a las tareas
- ✅ Interfaz de usuario moderna y responsive
- ✅ API REST completamente funcional
- ✅ Persistencia de datos con MongoDB

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js** - Entorno de ejecución JavaScript
- **Express.js** - Framework web para Node.js
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB

### Frontend
- **React** - Biblioteca de JavaScript para interfaces de usuario
- **Axios** - Cliente HTTP para realizar peticiones a la API
- **CSS3** - Estilos modernos con animaciones

## 📋 Prerrequisitos

Antes de ejecutar este proyecto, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión 14 o superior)
- [MongoDB](https://www.mongodb.com/) (local o MongoDB Atlas)
- [npm](https://www.npmjs.com/) (viene con Node.js)

## ⚙️ Instalación

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd mern-todo-app
```

### 2. Instalar dependencias

```bash
# Instalar dependencias del proyecto raíz
npm install

# Instalar dependencias del backend y frontend
npm run install-all
```

### 3. Configurar MongoDB

#### Opción A: MongoDB Local
- Asegúrate de que MongoDB esté ejecutándose en tu máquina local
- La aplicación se conectará automáticamente a `mongodb://localhost:27017/todoapp`

#### Opción B: MongoDB Atlas (Recomendado)
1. Crea una cuenta en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crea un nuevo cluster
3. Obtén la cadena de conexión
4. Crea un archivo `.env` en la carpeta `backend`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todoapp
NODE_ENV=development
```

## 🚀 Ejecución

### Desarrollo (Backend y Frontend simultáneamente)

```bash
npm run dev
```

Esto iniciará:
- Backend en `http://localhost:5000`
- Frontend en `http://localhost:3000`

### Ejecutar solo el Backend

```bash
npm run server
```

### Ejecutar solo el Frontend

```bash
npm run client
```

### Producción

```bash
# Construir el frontend
npm run build

# Ejecutar solo el backend (sirve archivos estáticos)
npm start
```

## 🔗 API Endpoints

### Todos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET    | `/api/todos` | Obtener todas las tareas |
| GET    | `/api/todos/:id` | Obtener una tarea específica |
| POST   | `/api/todos` | Crear una nueva tarea |
| PUT    | `/api/todos/:id` | Actualizar una tarea |
| PATCH  | `/api/todos/:id/toggle` | Cambiar estado de completado |
| DELETE | `/api/todos/:id` | Eliminar una tarea |

### Ejemplo de Petición POST

```json
{
  "title": "Completar el proyecto",
  "description": "Finalizar la aplicación Todo List",
  "priority": "high"
}
```

## 📁 Estructura del Proyecto

```
mern-todo-app/
├── backend/
│   ├── models/
│   │   └── Todo.js
│   ├── routes/
│   │   └── todos.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── .gitignore
│   └── package.json
├── .gitignore
├── package.json
└── README.md
```

## 🎨 Capturas de Pantalla

### Interfaz Principal
- Formulario para agregar nuevas tareas
- Lista de tareas con opciones de completar/eliminar
- Diseño responsive y moderno

### Características de las Tareas
- Título y descripción
- Prioridades con colores distintivos
- Fechas de creación y actualización
- Animaciones suaves

## 🔧 Configuración Adicional

### Variables de Entorno (Backend)

Crea un archivo `.env` en la carpeta `backend`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todoapp
NODE_ENV=development
```

### Configuración de Proxy (Frontend)

El frontend está configurado para usar un proxy hacia el backend en `http://localhost:5000`. Esto se encuentra en `frontend/package.json`:

```json
"proxy": "http://localhost:5000"
```

## 🚀 Despliegue

### Heroku

1. Instala [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli)
2. Inicia sesión: `heroku login`
3. Crea una nueva app: `heroku create nombre-de-tu-app`
4. Configura MongoDB Atlas como variable de entorno:
   ```bash
   heroku config:set MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todoapp
   ```
5. Despliega: `git push heroku main`

### Netlify + Heroku

- **Backend**: Despliega en Heroku
- **Frontend**: Despliega en Netlify
- Actualiza la URL de la API en el frontend

## 🤝 Contribución

1. Fork el proyecto
2. Crea tu Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la Branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - mira el archivo [LICENSE](LICENSE) para más detalles.

## 🐛 Solución de Problemas

### Problemas Comunes

1. **Error de conexión a MongoDB**
   - Verifica que MongoDB esté ejecutándose
   - Revisa la cadena de conexión en `.env`

2. **Puerto ya en uso**
   - Cambia el puerto en `.env` o mata el proceso que usa el puerto

3. **Dependencias faltantes**
   - Ejecuta `npm run install-all` para instalar todas las dependencias

### Logs de Desarrollo

Para ver los logs del servidor:
```bash
npm run server
```

Para ver los logs del cliente:
```bash
npm run client
```

## 📞 Contacto

Si tienes alguna pregunta o sugerencia, no dudes en contactarme.

---

⭐ ¡No olvides dar una estrella al repositorio si te fue útil!


