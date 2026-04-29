#  Sistema de Gestión de Usuarios — Spring Boot + Angular

Full Stack web application with JWT authentication, role-based access control and full CRUD.  
Backend: **Java 17 + Spring Boot 3 + MySQL** | Frontend: **Angular 17 + Bootstrap 5**

##  Features
- JWT Authentication (login / registro / logout)
- Role-based access: ADMIN y USER
- CRUD completo de usuarios con soft-delete
- Búsqueda en tiempo real
- Guards de rutas en Angular
- Responsive design (Bootstrap 5)
- Pruebas unitarias con JUnit 5 + Mockito

##  Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Java 17, Spring Boot 3, Spring Security |
| ORM | Hibernate, Spring Data JPA |
| Base de datos | MySQL 8 |
| Autenticación | JWT (jjwt 0.11) |
| Frontend | Angular 17, TypeScript |
| Estilos | Bootstrap 5 |
| Tests | JUnit 5, Mockito |

##  Cómo correr el proyecto

### Requisitos
- Java 17+
- Node.js 18+
- MySQL 8+

### Backend
```bash
# 1. Crear base de datos
mysql -u root -p -e "CREATE DATABASE gestion_db;"

# 2. Configurar credenciales en:
# backend/src/main/resources/application.properties

# 3. Correr
cd backend
./mvnw spring-boot:run
# API disponible en http://localhost:8080
```

### Frontend
```bash
cd frontend
npm install
ng serve
# App disponible en http://localhost:4200
```

## Estructura del Proyecto
```
proyecto1-spring-angular/
├── backend/
│   ├── src/main/java/com/cesar/gestion/
│   │   ├── controller/   # REST Controllers
│   │   ├── service/      # Business logic
│   │   ├── repository/   # JPA Repositories
│   │   ├── model/        # Entities
│   │   ├── security/     # JWT + Spring Security config
│   │   └── dto/          # Data Transfer Objects
│   └── pom.xml
└── frontend/
    └── src/app/
        ├── components/   # UI Components
        ├── services/     # HTTP Services + Interceptors
        ├── models/       # TypeScript interfaces
        └── guards/       # Route guards
```

## API Endpoints

| Method | Endpoint | Auth | Descripción |
|--------|----------|------|-------------|
| POST | /api/auth/login | ❌ | Iniciar sesión |
| POST | /api/auth/register | ❌ | Registro |
| GET | /api/usuarios | ADMIN | Listar todos |
| GET | /api/usuarios/{id} | ✅ | Obtener por ID |
| POST | /api/usuarios | ADMIN | Crear usuario |
| PUT | /api/usuarios/{id} | ADMIN | Actualizar |
| DELETE | /api/usuarios/{id} | ADMIN | Soft delete |

##  Autor
**Cesar Alexis Camargo Godinez**  
[LinkedIn](www.linkedin.com/in/cesar-alexis-camargo-godinez-19b703269) · [GitHub](https://github.com/camargogodinezc) · [Indeed](https://profile.indeed.com/p/cesaralexisc-485lr5g) 
