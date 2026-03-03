# Propuesta de despliegue

## Opción recomendada: Nube (AWS/DigitalOcean)
- Frontend: Vercel/Netlify o Nginx estático.
- Backend: VPS con Node.js + PM2 (o contenedor Docker).
- DB: MySQL gestionado (RDS/Cloud SQL) o MySQL en VPS.
- Reverse proxy: Nginx con HTTPS (Let's Encrypt).

## Variables y seguridad
- Variables sensibles en `.env` (nunca en repo).
- Copias de seguridad automáticas de MySQL.
- Logs centralizados (CloudWatch/Datadog/ELK).

## Escalabilidad
- Separar servicio de notificaciones WhatsApp en worker asíncrono.
- Balanceador para API si crece concurrencia.
- Cachear consultas de dashboard si volumen alto.
