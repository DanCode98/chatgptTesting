import { useState } from 'react';
import api from '../services/api';

export default function ValidateTurnPage() {
  const [qrPayload, setQrPayload] = useState('');
  const [message, setMessage] = useState('');

  const validate = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await api.post(
        '/turns/validate',
        { qrPayload },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage(response.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error al validar');
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-4">Lector/Validador de Turnos</h1>
      <p className="text-sm text-gray-600 mb-2">Pega el payload del QR escaneado.</p>
      <textarea className="w-full border rounded p-2 h-40" value={qrPayload} onChange={(e) => setQrPayload(e.target.value)} />
      <button className="bg-green-600 text-white px-4 py-2 rounded mt-3" onClick={validate}>Validar</button>
      {message && <p className="mt-3 font-medium">{message}</p>}
    </div>
  );
}
