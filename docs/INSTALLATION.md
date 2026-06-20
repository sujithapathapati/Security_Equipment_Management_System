# SEMS Installation Guide

## Prerequisites

- Java 17 or newer
- Maven 3.9 or the included Maven wrapper
- Node.js 18 or newer
- MySQL 8

## 1. Create Database

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p hpcl_sems < database/sample-data.sql
```

## 2. Configure Backend

Create environment variables before starting the API:

```bash
set DB_USERNAME=sems_user
set DB_PASSWORD=change_me
set JWT_SECRET=replace-with-a-strong-256-bit-secret
set CORS_ORIGINS=http://localhost:5173
```

For PowerShell:

```powershell
$env:DB_USERNAME="sems_user"
$env:DB_PASSWORD="change_me"
$env:JWT_SECRET="replace-with-a-strong-256-bit-secret"
$env:CORS_ORIGINS="http://localhost:5173"
```

The local development defaults are in `backend/src/main/resources/application.yml`.

## 3. Run Backend

```bash
cd backend
./mvnw spring-boot:run
```

Windows without Maven wrapper:

```powershell
cd backend
mvn spring-boot:run
```

API base URL:

```text
http://localhost:8080/api
```

OpenAPI UI:

```text
http://localhost:8080/api/swagger-ui.html
```

## 4. Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 5. Build For Production

Frontend:

```bash
cd frontend
npm run build
```

Backend:

```bash
cd backend
mvn clean package
java -jar target/sems-backend-1.0.0.jar
```

## 6. Deployment Checklist

- Replace demo credentials.
- Use HTTPS and secure cookies at the reverse proxy layer.
- Set strong `JWT_SECRET`.
- Restrict `CORS_ORIGINS`.
- Configure MySQL backups.
- Configure mail settings for email notifications.
- Store uploads on a backed-up volume.
- Review roles before go-live.
