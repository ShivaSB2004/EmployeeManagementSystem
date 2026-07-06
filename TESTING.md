# Testing Guide

## Backend Testing

### Unit / Integration Tests
```bash
cd employee-management-backend
mvn test
```

### Postman Testing
1. Import `postman/Employee-Management-System.postman_collection.json`
2. Set `baseUrl` to `http://localhost:8081`
3. Execute **Login** → copy token to `token` variable
4. Test all CRUD endpoints

### Test Cases

| # | Test | Expected Result |
|---|------|-----------------|
| 1 | Login with valid credentials | 200, JWT token returned |
| 2 | Login with invalid credentials | 401 Unauthorized |
| 3 | Access protected route without token | 401 Unauthorized |
| 4 | Admin creates employee | 201 Created |
| 5 | Duplicate employee code | 409 Conflict |
| 6 | Duplicate email | 409 Conflict |
| 7 | Get employee by invalid ID | 404 Not Found |
| 8 | Export employees (Admin) | Excel file download |
| 9 | Employee accesses admin-only route | 403 Forbidden |
| 10 | JWT expired token | 401 with expired message |

## Frontend Testing

### Manual Test Checklist

- [ ] Login page validation (empty fields)
- [ ] Admin login redirects to dashboard
- [ ] Employee login redirects to profile
- [ ] Dashboard cards show correct counts
- [ ] Charts render (department, hiring, gender, salary)
- [ ] Employee list pagination works
- [ ] Search by name, email, department
- [ ] Filter by Active/Inactive status
- [ ] Sort by name, salary, join date
- [ ] Add employee with validation errors
- [ ] Add employee with profile image upload
- [ ] Edit employee updates data
- [ ] Delete employee shows confirmation dialog
- [ ] Export downloads `employees.xlsx`
- [ ] Department CRUD operations
- [ ] Profile edit for employee role
- [ ] Change password validation
- [ ] Dark mode toggle persists
- [ ] Responsive layout on mobile
- [ ] 404 page for invalid routes
- [ ] Session timeout redirects to login

## Sample Test Data

After running `database/sample-data.sql`:
- 5 departments
- 8 employees (7 active, 1 inactive)
- 5 user accounts (1 admin, 4 employees)

Login credentials: `admin` / `admin123` or `john.doe` / `employee123`
