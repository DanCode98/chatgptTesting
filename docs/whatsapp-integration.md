# Especificación de Integración WhatsApp

## Opción recomendada
- WhatsApp Business Cloud API (Meta) o proveedor (Twilio, 360dialog, Gupshup).

## Flujo
1. Backend registra turno y genera QR (Data URL o imagen subida a storage).
2. Backend construye payload de plantilla:
   - Nombre del usuario.
   - Evento.
   - Número de turno.
   - Hora aproximada.
   - QR como imagen.
3. Se envía por endpoint HTTPS del proveedor.
4. Se almacena el `providerMessageId` para trazabilidad.

## Campos mínimos enviados
- `to`: número en formato E.164.
- `template_name`: confirmación de turno.
- `variables`: nombre, evento, turno, hora.
- `media`: URL pública o binario de QR.

## Seguridad y operación
- Token en variables de entorno.
- Reintentos con backoff en errores 5xx.
- Webhook de estado para entrega/fallo.
- Registro de auditoría por envío.
