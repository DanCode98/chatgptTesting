import { useState } from 'react';
import api from '../services/api';

export default function RegisterPage() {
  const [form, setForm] = useState({ eventId: '', fullName: '', phone: '' });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await api.post('/turns/register', {
        eventId: Number(form.eventId),
        fullName: form.fullName,
        phone: form.phone
      });
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'No se pudo registrar el turno');
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
      <h1 className="text-2xl font-bold mb-4">Registro de Turno</h1>
      <form onSubmit={submit} className="space-y-4">
        <input className="w-full border rounded p-2" placeholder="ID del evento" onChange={(e) => setForm({ ...form, eventId: e.target.value })} required />
        <input className="w-full border rounded p-2" placeholder="Nombre completo" onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />
        <input className="w-full border rounded p-2" placeholder="Teléfono" onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Registrar</button>
      </form>

      {error && <p className="text-red-600 mt-4">{error}</p>}

      {result && (
        <div className="mt-6 border-t pt-4">
          <p><strong>Turno:</strong> {result.shiftNumber}</p>
          <p><strong>Hora estimada:</strong> {result.estimatedTime}</p>
          <img src={result.qrCodeDataUrl} alt="QR de turno" className="mt-3 w-52 h-52" />
        </div>
      )}
    </div>
  );
}
