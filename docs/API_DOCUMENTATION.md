# SEMS API Documentation

Base URL:

```text
http://localhost:8080/api
```

All protected endpoints require:

```http
Authorization: Bearer <jwt-token>
```

## Authentication

### Login

`POST /auth/login`

```json
{
  "email": "admin@hpcl-sems.local",
  "password": "Admin@123"
}
```

Response:

```json
{
  "token": "jwt-token",
  "tokenType": "Bearer",
  "email": "admin@hpcl-sems.local",
  "fullName": "SEMS Administrator",
  "roles": ["ADMIN"]
}
```

## Dashboard

| Method | Endpoint | Roles |
| --- | --- | --- |
| GET | `/dashboard/summary` | Admin, Security Officer, Store Manager |
| GET | `/dashboard/activity` | Admin, Store Manager |

## Equipment

| Method | Endpoint | Description | Roles |
| --- | --- | --- | --- |
| GET | `/equipment` | Search and filter equipment | All roles |
| GET | `/equipment/{id}` | Get equipment details | All roles |
| POST | `/equipment` | Add equipment | Admin, Store Manager |
| PUT | `/equipment/{id}` | Update equipment | Admin, Store Manager |
| DELETE | `/equipment/{id}` | Delete equipment | Admin |
| POST | `/equipment/{id}/image` | Upload equipment image | Admin, Store Manager |
| GET | `/equipment/{id}/qr` | Download QR code PNG | All roles |
| GET | `/equipment/{id}/history` | Assignment, maintenance, and damage timeline | All roles |

Equipment search parameters:

```text
keyword, categoryId, status, departmentId, fromDate, toDate, page, size
```

## Assignments

| Method | Endpoint | Description | Roles |
| --- | --- | --- | --- |
| GET | `/assignments` | List assignments | Admin, Security Officer, Store Manager |
| POST | `/assignments` | Assign equipment | Admin |
| PUT | `/assignments/{id}/return` | Return equipment | Admin, Security Officer |

## Maintenance

| Method | Endpoint | Description | Roles |
| --- | --- | --- | --- |
| GET | `/maintenance` | List requests | Admin, Store Manager |
| POST | `/maintenance` | Raise request | Admin, Security Officer, Store Manager |
| PUT | `/maintenance/{id}/approve` | Approve request | Admin |
| PUT | `/maintenance/{id}/reject` | Reject request | Admin |
| PUT | `/maintenance/{id}/complete` | Complete request | Admin, Store Manager |

## Damage Reports

| Method | Endpoint | Description | Roles |
| --- | --- | --- | --- |
| GET | `/damage-reports` | List reports | Admin, Store Manager |
| POST | `/damage-reports` | Report damage | Admin, Security Officer |
| POST | `/damage-reports/{id}/image` | Upload damage image | Admin, Security Officer |
| PUT | `/damage-reports/{id}/resolve` | Resolve report | Admin, Store Manager |

## Inventory

| Method | Endpoint | Description | Roles |
| --- | --- | --- | --- |
| GET | `/inventory/summary` | Stock and alert summary | All roles |
| PUT | `/inventory/{equipmentId}/stock` | Add or reduce stock | Admin, Store Manager |

## Reports

| Method | Endpoint | Description | Roles |
| --- | --- | --- | --- |
| GET | `/reports/export/inventory?format=pdf` | Inventory report | Admin, Store Manager |
| GET | `/reports/export/assignments?format=csv` | Assignment report | Admin |
| GET | `/reports/export/maintenance?format=xlsx` | Maintenance report | Admin, Store Manager |
| GET | `/reports/export/damages?format=pdf` | Damage report | Admin, Store Manager |
| GET | `/reports/history` | Generated report history | Admin |

Formats: `pdf`, `csv`, `xlsx`.

## Users

| Method | Endpoint | Description | Roles |
| --- | --- | --- | --- |
| GET | `/users` | List users | Admin |
| POST | `/users` | Create user | Admin |
| PUT | `/users/{id}` | Update user | Admin |
| DELETE | `/users/{id}` | Disable user | Admin |

## Notifications

| Method | Endpoint | Description | Roles |
| --- | --- | --- | --- |
| GET | `/notifications` | List my notifications | All roles |
| PUT | `/notifications/{id}/read` | Mark as read | All roles |

## Audit Logs

| Method | Endpoint | Description | Roles |
| --- | --- | --- | --- |
| GET | `/audit-logs` | Search audit trail | Admin |
