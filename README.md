# Sistema Gestor de Turnos con Registro por WhatsApp

Implementación base full-stack para administrar eventos con cupos limitados, registro de turnos por teléfono, generación de QR y validación de acceso.

## Stack usado
- Frontend: HTML + TailwindCSS + React.
- Backend: Node.js + Express.
- Base de datos: MySQL.
- Integraciones: generación de QR (`qrcode`) y stub de WhatsApp.

## Estructura
- `backend/`: API REST modular.
- `frontend/`: interfaz de registro y vista de confirmación.
- `docs/database.sql`: modelo relacional normalizado.
- `docs/api.md`: endpoints documentados.
- `docs/whatsapp-integration.md`: especificación de integración.
- `docs/deployment.md`: propuesta de despliegue.

## Puesta en marcha rápida
1. Crear base de datos ejecutando `docs/database.sql`.
2. En backend:
   - copiar `.env.example` a `.env` y ajustar variables.
   - `npm install`
   - `npm run start`
3. Servir `frontend/index.html` (Live Server o similar).

## Módulos cubiertos
1. Panel administrativo: login, CRUD de usuarios admin y roles.
2. Gestión de eventos/turnos: creación, listado, estado y estadísticas básicas.
3. Registro usuario final: alta con validación de cupo/duplicado, turno automático, QR y mensaje WhatsApp (stub).
4. Lector/validación: endpoint para validar QR en tiempo real y marcar turno usado.
