# Propuesta de despliegue

## Opción VPS / nube
- **Frontend estático**: Nginx o servicio estático (S3 + CloudFront / Vercel).
- **Backend Node.js**: contenedor Docker detrás de Nginx reverse proxy.
- **Base de datos MySQL**: servicio administrado (RDS, Cloud SQL) o contenedor separado.

## Pasos recomendados
1. Variables de entorno seguras (Secret Manager).
2. Migraciones SQL iniciales (`docs/database.sql`).
3. TLS con Let's Encrypt o certificado administrado.
4. Monitoreo:
   - logs de aplicación
   - uptime checks
   - alertas de errores 5xx
5. Backups diarios de MySQL y retención de auditoría.

## Escalabilidad
- Backend stateless horizontal.
- Cache opcional para dashboard.
- Cola para envíos WhatsApp masivos/reintentos.
