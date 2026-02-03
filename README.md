# 🛍️ Sistema de Gestión de Productos

Sistema completo de CRUD de productos utilizando **NestJS**, **Vue 3 (Nuxt SSR)**, **PostgreSQL** y **Docker**.

## 📮 Indicaciones para revisión

- **Tecnologías utilizadas**: NestJS, TypeORM, PostgreSQL, Nuxt 3 (Vue SSR), Docker y Docker Compose.
- **Cómo levantar el proyecto**:
  - Con Docker (recomendado):
    - `docker-compose up -d`
    - Si algún servicio tarda: `docker-compose up -d postgres` y luego `docker-compose up -d backend frontend`
    - App: Backend `http://localhost:3000`, Frontend `http://localhost:3001`
  - Sin Docker (opcional para desarrollo): ver sección "Desarrollo Local" más abajo.
- **Compartir repo**:
  - Sube el proyecto a GitHub o GitLab y comparte acceso a: `joseph@playgrouplatam.com` y `talentoycultura@playgrouplatam.com`.
  - Pasos sugeridos:
    1. Inicializar repo y primer commit:
       ```bash
       git init
       git add .
       git commit -m "Prueba técnica: CRUD productos (NestJS + Nuxt + Docker)"
       ```
    2. Crear repo en GitHub/GitLab y agregar remoto:
       ```bash
       git remote add origin https://github.com/<tu-usuario>/<tu-repo>.git
       git branch -M main
       git push -u origin main
       ```
    3. En la plataforma, añade a los correos como colaboradores/invitados, o comparte el enlace del repo por email.

## 🚀 Tecnologías Utilizadas

### Backend
- **NestJS** - Framework de Node.js con TypeScript
- **TypeORM** - ORM para gestión de base de datos
- **PostgreSQL** - Base de datos relacional
- **Class Validator** - Validación de DTOs

### Frontend
- **Nuxt 3** - Framework de Vue con SSR (Server-Side Rendering)
- **Vue 3** - Framework progresivo de JavaScript
- **Composition API** - API moderna de Vue

### DevOps
- **Docker** - Contenedorización de servicios
- **Docker Compose** - Orquestación de contenedores

## 📋 Requisitos Previos

- [Docker](https://www.docker.com/get-started) instalado
- [Docker Compose](https://docs.docker.com/compose/install/) instalado
- (Opcional) Node.js 20+ para desarrollo local sin Docker

## 🏗️ Estructura del Proyecto

```
Tarea/
├── backend/                    # API NestJS
│   ├── src/
│   │   ├── products/          # Módulo de productos
│   │   │   ├── dto/           # Data Transfer Objects
│   │   │   ├── product.entity.ts
│   │   │   ├── products.controller.ts
│   │   │   ├── products.service.ts
│   │   │   └── products.module.ts
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── Dockerfile
│   └── package.json
│
├── frontend/                   # Frontend Nuxt 3 (Vue SSR)
│   ├── pages/                 # Rutas de la aplicación
│   │   ├── index.vue          # Lista de productos
│   │   └── products/
│   │       ├── [id].vue       # Editar producto
│   │       └── new.vue        # Crear producto
│   ├── assets/css/            # Estilos globales
│   ├── nuxt.config.ts         # Configuración de Nuxt
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml          # Orquestación de servicios
├── .env                        # Variables de entorno
└── README.md
```

## 🎯 Características

### CRUD Completo de Productos
- ✅ **Crear** productos nuevos
- ✅ **Leer** lista y detalles de productos
- ✅ **Actualizar** información de productos
- ✅ **Eliminar** productos

### Campos del Producto
- `id` - Identificador único (auto-generado)
- `nombre` - Nombre del producto
- `descripcion` - Descripción detallada
- `precio` - Precio en formato decimal
- `stock` - Cantidad disponible
- `imagen` - URL de imagen del producto
- `createdAt` - Fecha de creación (auto-generado)
- `updatedAt` - Fecha de última actualización (auto-generado)

## 🚀 Inicio Rápido con Docker

### 1. Clonar y navegar al proyecto
```bash
cd Tarea
```

### 2. Levantar todos los servicios
```bash
docker-compose up -d
```

Este comando iniciará:
- **PostgreSQL** en `localhost:5432`
- **Backend (NestJS)** en `http://localhost:3000`
- **Frontend (Nuxt)** en `http://localhost:3001`

### 3. Acceder a la aplicación
Abre tu navegador en: **http://localhost:3001**

## 🛠️ Desarrollo Local (sin Docker)

### Backend

```bash
cd backend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env

# Editar .env con tu configuración de PostgreSQL local

# Iniciar en modo desarrollo
npm run start:dev
```

El backend estará disponible en `http://localhost:3000`

### Frontend

```bash
cd frontend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env

# Editar .env con la URL del backend

# Iniciar en modo desarrollo
npm run dev
```

El frontend estará disponible en `http://localhost:3001`

## 📡 API Endpoints

### Productos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/products` | Obtener todos los productos |
| `GET` | `/products/:id` | Obtener un producto por ID |
| `POST` | `/products` | Crear un nuevo producto |
| `PATCH` | `/products/:id` | Actualizar un producto |
| `DELETE` | `/products/:id` | Eliminar un producto |

### Ejemplo de Request (POST /products)

```json
{
  "nombre": "Laptop HP",
  "descripcion": "Laptop HP 15.6 pulgadas, Intel i5, 8GB RAM",
  "precio": 599.99,
  "stock": 15,
  "imagen": "https://example.com/laptop.jpg"
}
```

### Ejemplo de Response

```json
{
  "id": 1,
  "nombre": "Laptop HP",
  "descripcion": "Laptop HP 15.6 pulgadas, Intel i5, 8GB RAM",
  "precio": 599.99,
  "stock": 15,
  "imagen": "https://example.com/laptop.jpg",
  "createdAt": "2026-02-03T10:00:00.000Z",
  "updatedAt": "2026-02-03T10:00:00.000Z"
}
```

## 🐳 Comandos Docker Útiles

```bash
# Levantar servicios en segundo plano
docker-compose up -d

# Ver logs de todos los servicios
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f backend
docker-compose logs -f frontend

# Detener servicios
docker-compose down

# Detener y eliminar volúmenes (base de datos)
docker-compose down -v

# Reconstruir servicios
docker-compose up --build

# Ejecutar comando en un contenedor
docker-compose exec backend npm run start:dev
```

## 🔧 Variables de Entorno

### Backend (.env)
```env
DATABASE_HOST=postgres
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=productos_db
PORT=3000
FRONTEND_URL=http://localhost:3001
```

### Frontend (.env)
```env
API_URL_INTERNAL=http://backend:3000
API_URL_PUBLIC=http://localhost:3000
```

## 🎨 Características del Frontend

- ✨ **Server-Side Rendering (SSR)** con Nuxt 3
- 🎯 **Composables** para lógica reutilizable
- 💅 **Diseño moderno** con gradientes y animaciones
- 📱 **Responsive** - Se adapta a diferentes tamaños de pantalla
- ⚡ **Validación** de formularios en tiempo real
- 🔄 **Actualización automática** de datos

## 🏛️ Arquitectura del Backend

- **Módulos** - Organización por características (Products)
- **Controllers** - Manejo de rutas HTTP
- **Services** - Lógica de negocio
- **Entities** - Modelos de base de datos con TypeORM
- **DTOs** - Validación de datos de entrada
- **Decorators** - Validadores de Class Validator

## 🧪 Testing

### Backend
```bash
cd backend
npm run test
npm run test:e2e
```

### Frontend
```bash
cd frontend
npm run test
```

## 📦 Producción

### Construir para producción
```bash
# Backend
cd backend
npm run build
npm run start:prod

# Frontend
cd frontend
npm run build
npm start
```

### Docker para producción
```bash
docker-compose -f docker-compose.prod.yml up --build
```

## 🐛 Solución de Problemas

### El backend no conecta a la base de datos
- Verifica que PostgreSQL esté corriendo: `docker-compose ps`
- Revisa los logs: `docker-compose logs postgres`
- Verifica las credenciales en `.env`

### El frontend no carga datos
- Verifica que el backend esté corriendo: `http://localhost:3000/products`
- Revisa la variable `API_URL` en el frontend
- Verifica los logs: `docker-compose logs frontend`

### Puertos ocupados
Si los puertos están ocupados, puedes cambiarlos en `docker-compose.yml`:
```yaml
ports:
  - "3002:3000"  # Cambia 3000 por otro puerto
```

## 📝 Notas Adicionales

- La base de datos se sincroniza automáticamente con las entidades (solo desarrollo)
- Los cambios en el código se reflejan automáticamente (hot reload)
- Los datos persisten en un volumen de Docker
- CORS está habilitado para desarrollo

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es parte de una prueba técnica.

## 👤 Autor

Alexander - Prueba Práctica

---

**¡Desarrollado con ❤️ usando NestJS, Vue 3 (Nuxt SSR) y Docker!**
