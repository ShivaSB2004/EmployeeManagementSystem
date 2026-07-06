# Employee Management System

A full-stack Employee Management System built with **React 19**, **Spring Boot 3**, and **MySQL 8**. Features JWT authentication, role-based access control, dashboard analytics, Excel export, and a responsive UI with dark mode.

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React 19, React Router DOM, Axios, Bootstrap 5, React Hook Form, React Toastify, Chart.js |
| Backend | Java 21, Spring Boot 3, Spring Security, Spring Data JPA, JWT, Apache POI |
| Database | MySQL 8 |

## Project Structure

```
EmployeeManageSys/
├── employee-management-backend/     # Spring Boot REST API
│   ├── src/main/java/com/employeemanagement/
│   │   ├── controller/
│   │   ├── service/ & serviceImpl/
│   │   ├── repository/
│   │   ├── entity/
│   │   ├── dto/
│   │   ├── mapper/
│   │   ├── security/
│   │   ├── exception/
│   │   ├── util/
│   │   └── config/
│   └── src/main/resources/application.properties
├── employee-management-frontend/    # React SPA
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── hooks/
│       ├── utils/
│       └── context/
├── database/
│   ├── schema.sql
│   └── sample-data.sql
└── postman/
    └── Employee-Management-System.postman_collection.json
```

## Prerequisites

- Java 21 JDK
- Maven 3.9+
- Node.js 18+ and npm
- MySQL 8.0+
- IntelliJ IDEA / VS Code

## Setup Instructions

### 1. Database Setup

```sql
-- Run in MySQL Workbench or CLI
source database/schema.sql;
source database/sample-data.sql;
```

Or let Spring Boot auto-create tables (`spring.jpa.hibernate.ddl-auto=update`).

### 2. Backend Configuration

Edit `employee-management-backend/src/main/resources/application.properties`:

```properties
spring.datasource.username=root
spring.datasource.password=your_mysql_password
```

### 3. Run Backend

```bash
cd employee-management-backend
mvn spring-boot:run
```

API runs at: `http://localhost:8081`

### 4. Run Frontend

```bash
cd employee-management-frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

## Default Credentials

| Role | Username | Password |
|------|----------|----------|
| Admin | admin | admin123 |

> Admin user is auto-created on first startup via `DataInitializer`.

## User Roles

### Admin
- Dashboard with analytics charts
- CRUD employees (add, edit, delete, search, filter, paginate)
- Manage departments
- Export employees to Excel (`employees.xlsx`)
- Toggle employee status

### Employee
- View and edit personal profile
- Change password
- View employee details

## REST API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/change-password` | Change password |
| POST | `/api/auth/logout` | Logout |

### Employees
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/{id}` | Get employee by ID |
| GET | `/api/employees/pagination` | Paginated list with filters |
| GET | `/api/employees/search` | Search employees |
| GET | `/api/employees/export` | Export to Excel (Admin) |
| POST | `/api/employees` | Create employee (Admin) |
| PUT | `/api/employees/{id}` | Update employee (Admin) |
| DELETE | `/api/employees/{id}` | Delete employee (Admin) |
| PATCH | `/api/employees/{id}/toggle-status` | Toggle status (Admin) |
| GET | `/api/employees/profile/me` | Get own profile (Employee) |
| PUT | `/api/employees/profile/me` | Update own profile (Employee) |

### Departments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/departments` | Get all departments |
| GET | `/api/departments/{id}` | Get department by ID |
| GET | `/api/departments/search` | Search departments |
| POST | `/api/departments` | Create (Admin) |
| PUT | `/api/departments/{id}` | Update (Admin) |
| DELETE | `/api/departments/{id}` | Delete (Admin) |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard` | Dashboard statistics |

## Frontend Pages

- `/login` - Login page
- `/dashboard` - Admin dashboard with charts
- `/employees` - Employee list with search, filter, pagination
- `/employees/add` - Add employee form
- `/employees/edit/:id` - Edit employee
- `/employees/:id` - Employee details
- `/departments` - Department management
- `/profile` - Employee profile (view/edit)
- `/change-password` - Change password
- `*` - 404 page

## Security

- BCrypt password encoding
- JWT token-based authentication (24h expiry)
- Role-based authorization (`ADMIN`, `EMPLOYEE`)
- CORS configured for `localhost:5173` and `localhost:3000`
- Protected routes on frontend
- Session timeout handling (401 redirect to login)

## Testing Guide

### Backend (Postman)
1. Import `postman/Employee-Management-System.postman_collection.json`
2. Run **Login** request with admin credentials
3. Copy JWT token to collection variable `token`
4. Test other endpoints

### Frontend
1. Login as admin → verify dashboard loads with charts
2. Add/edit/delete employees
3. Search and filter employee list
4. Export Excel file
5. Manage departments
6. Toggle dark mode
7. Login as employee → verify profile and change password

### Manual API Test
```bash
curl -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

## Deployment Guide

### Backend (JAR)
```bash
cd employee-management-backend
mvn clean package -DskipTests
java -jar target/employee-management-backend-1.0.0.jar
```

Set environment variables for production:
```properties
SPRING_DATASOURCE_URL=jdbc:mysql://your-host:3306/employee_management
SPRING_DATASOURCE_USERNAME=prod_user
SPRING_DATASOURCE_PASSWORD=prod_password
JWT_SECRET=your-base64-encoded-secret
```

### Frontend (Static Build)
```bash
cd employee-management-frontend
npm run build
```

Deploy `dist/` folder to Nginx, Apache, or Vercel/Netlify.

Set `VITE_API_URL=https://your-api-domain.com` before building.

### Nginx Example
```nginx
server {
    listen 80;
    root /var/www/ems/dist;
    location / {
        try_files $uri /index.html;
    }
    location /api {
        proxy_pass http://localhost:8080;
    }
}
```

## Git Commit Structure (Suggested)

```
feat: initialize spring boot backend with layered architecture
feat: add JWT security and role-based authorization
feat: implement employee and department CRUD APIs
feat: add dashboard analytics and excel export
feat: create react frontend with routing and auth context
feat: add employee list with pagination, search, and filters
feat: implement dashboard charts and dark mode
docs: add README, SQL schema, and Postman collection
```

## License

MIT
