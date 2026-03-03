const QRCode = require('qrcode');

async function generateQr(payload) {
  const qrText = JSON.stringify(payload);
  const dataUrl = await QRCode.toDataURL(qrText, { errorCorrectionLevel: 'M' });
  return { qrText, dataUrl };
}

module.exports = { generateQr };
