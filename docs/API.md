# Endpoints API REST

Base URL: `http://localhost:4000/api`

## Auth
- `POST /auth/login`
  - Body: `{ "email": "admin@x.com", "password": "123456" }`

## Usuarios administrativos (requiere admin)
- `GET /admin/users`
- `POST /admin/users`
- `PUT /admin/users/:id`
- `DELETE /admin/users/:id`

## Eventos
- `GET /events` (admin/operator)
- `POST /events` (admin/operator)
  - Body: `{ "name", "eventDate", "startTime", "maxSlots", "slotDurationMinutes" }`
- `PATCH /events/:id/finalize` (admin/operator)

## Turnos
- `POST /turns/register` (público)
  - Body: `{ "eventId", "fullName", "phone" }`
- `POST /turns/validate` (admin/operator)
  - Body: `{ "qrPayload": "..." }`
