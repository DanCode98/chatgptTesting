export async function sendTurnoMessage({ phone, customerName, turnoNumero, eventName, estimatedAt, qrDataUrl }) {
  const providerPayload = {
    to: phone,
    type: 'template',
    template: {
      name: 'confirmacion_turno',
      language: 'es',
      components: [
        { type: 'body', parameters: [customerName, eventName, String(turnoNumero), estimatedAt] },
        { type: 'media', mediaType: 'image', data: qrDataUrl }
      ]
    }
  };

  // Integración de ejemplo: reemplazar con cliente real de WhatsApp Business API/proveedor.
  console.info('WHATSAPP_STUB', providerPayload);
  return { delivered: true, providerMessageId: `stub-${Date.now()}` };
}
