import QRCode from 'qrcode';

export async function generateTurnoQR(payload) {
  const jsonPayload = JSON.stringify(payload);
  const qrDataUrl = await QRCode.toDataURL(jsonPayload);
  return { jsonPayload, qrDataUrl };
}
