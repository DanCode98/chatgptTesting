# Sistema Gestor de Turnos con Registro vía WhatsApp

Implementación base full-stack del sistema solicitado, con:
- Backend Node.js + Express + MySQL.
- Frontend React + TailwindCSS.
- Registro de turnos con QR único y envío por WhatsApp (mock/proveedor configurable).
- Validación de turnos por payload QR.

## Estructura de carpetas

```text
backend/
  schema.sql
  src/
    app.js
    server.js
    config/db.js
    controllers/
    middleware/
    models/
    routes/
    services/
    utils/
frontend/
  src/
    App.jsx
    pages/
docs/
  API.md
  ARCHITECTURE.md
  WHATSAPP_INTEGRATION.md
  DEPLOYMENT.md
```

## Inicio rápido

### 1) Base de datos
Ejecutar `backend/schema.sql` en MySQL.

### 2) Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### 3) Frontend
```bash
cd frontend
npm install
npm run dev
```

## Seguridad incluida
- Hash de contraseñas con bcrypt.
- JWT para autenticación.
- Control de acceso por rol (admin/operator).
- Restricción anti-duplicados por teléfono+evento en DB y backend.
- Logs de auditoría en tabla `audit_logs`.
