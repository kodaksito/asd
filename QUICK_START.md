# Guía de Inicio Rápido - Todo List MERN

## 🚀 Inicio Rápido (5 minutos)

### 1. Instalar dependencias
```bash
# Instalar todas las dependencias
npm install
npm run install-all
```

### 2. Configurar MongoDB
```bash
# Opción A: Usar MongoDB local (default)
# La aplicación se conectará a mongodb://localhost:27017/todoapp

# Opción B: Usar MongoDB Atlas
# Editar backend/.env y agregar tu URI de MongoDB Atlas
```

### 3. Ejecutar la aplicación
```bash
# Ejecutar backend y frontend simultáneamente
npm run dev

# O ejecutar por separado:
npm run server  # Backend en puerto 5000
npm run client  # Frontend en puerto 3000
```

### 4. Abrir en el navegador
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`

## 📋 Funcionalidades Disponibles

- ✅ Crear nuevas tareas
- ✅ Marcar tareas como completadas
- ✅ Eliminar tareas
- ✅ Establecer prioridades (Alta, Media, Baja)
- ✅ Agregar descripciones
- ✅ Ver fechas de creación/modificación

## 🔧 Comandos Útiles

```bash
# Instalar dependencias
npm run install-all

# Desarrollo
npm run dev

# Solo backend
npm run server

# Solo frontend
npm run client

# Build para producción
npm run build

# Iniciar en producción
npm start
```

## 🔗 Endpoints API

- `GET /api/todos` - Obtener todas las tareas
- `POST /api/todos` - Crear nueva tarea
- `PUT /api/todos/:id` - Actualizar tarea
- `PATCH /api/todos/:id/toggle` - Cambiar estado completado
- `DELETE /api/todos/:id` - Eliminar tarea

## 🐛 Solución de Problemas

### Puerto ya en uso
```bash
# Cambiar puerto en backend/.env
PORT=5001
```

### MongoDB no conecta
```bash
# Verificar que MongoDB esté ejecutándose
sudo systemctl status mongod

# O usar MongoDB Atlas en backend/.env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/todoapp
```

### Dependencias faltantes
```bash
npm run install-all
```

¡Listo! Tu aplicación Todo List con MERN stack está funcionando. 🎉