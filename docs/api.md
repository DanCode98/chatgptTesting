# API REST - Sistema Gestor de Turnos

## Autenticación
### POST `/api/auth/login`
Body:
```json
{ "email": "admin@demo.com", "password": "123456" }
```
Respuesta: JWT + perfil.

## Usuarios administrativos (rol admin)
- `GET /api/admin-users`
- `POST /api/admin-users`
- `PATCH /api/admin-users/:id`
- `DELETE /api/admin-users/:id`

## Eventos (rol admin/operator)
- `GET /api/events`
- `POST /api/events`
- `PATCH /api/events/:id/status`

### POST `/api/events`
```json
{
  "name": "Feria de Empleo",
  "eventDate": "2026-08-15",
  "startTime": "09:00:00",
  "maxTurns": 200,
  "turnDurationMinutes": 6
}
```

## Registro de turnos (público)
### POST `/api/events/:eventId/register`
```json
{
  "fullName": "Juan Pérez",
  "phone": "+525512345678"
}
```
Respuesta esperada:
- `turnoNumero`
- `estimatedAt`
- `qrDataUrl`
- detalle de entrega WhatsApp (stub)

## Validación QR (rol admin/operator)
### POST `/api/qr/validate`
```json
{ "qrPayload": "{...}" }
```
Reglas:
- Activo -> marca usado
- Usado -> advertencia 409
- Inexistente -> 404

## Errores comunes
- `400`: validación de entrada
- `401`: no autenticado
- `403`: sin permisos
- `404`: recurso no encontrado
- `409`: duplicado, evento lleno o turno ya usado
