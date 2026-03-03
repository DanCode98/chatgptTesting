# Integración WhatsApp

El proyecto implementa un servicio desacoplado `whatsappService` con dos modos:

1. `WHATSAPP_PROVIDER=mock`
   - Simula envío (logs de consola).
   - Útil para desarrollo local y pruebas.

2. Proveedor real (pendiente)
   - Configurar `WHATSAPP_API_URL` y `WHATSAPP_API_TOKEN`.
   - Enviar mensaje con:
     - Confirmación de registro.
     - Número de turno.
     - Fecha/hora estimada.
     - Imagen QR o link seguro al QR.

## Recomendación de proveedor
- Meta WhatsApp Business Cloud API.
- Twilio WhatsApp API.
- Gupshup o 360dialog.

## Buenas prácticas
- Usar plantillas aprobadas por Meta para mensajes proactivos.
- Persistir estado de entrega (`sent`, `delivered`, `failed`).
- Reintentos con cola (ej. BullMQ + Redis).
