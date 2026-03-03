async function sendTurnConfirmation({ phone, eventName, shiftNumber, estimatedTime, qrCodeDataUrl }) {
  const provider = process.env.WHATSAPP_PROVIDER || 'mock';

  if (provider === 'mock') {
    console.log('[MOCK WhatsApp]', { phone, eventName, shiftNumber, estimatedTime, qrSent: Boolean(qrCodeDataUrl) });
    return { delivered: true, provider: 'mock' };
  }

  // Integración real con proveedor externo (ejemplo conceptual)
  // Aquí se enviaría el template/texto y la imagen QR codificada según el API del proveedor.
  return { delivered: false, provider, message: 'Implementación pendiente para proveedor real' };
}

module.exports = { sendTurnConfirmation };
