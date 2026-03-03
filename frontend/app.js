const { useEffect, useState } = React;

function App() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({ eventId: '', fullName: '', phone: '' });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:4000/api/events', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token') || ''}` }
    })
      .then((res) => res.json())
      .then((data) => setEvents(Array.isArray(data) ? data.filter((e) => e.status === 'active') : []))
      .catch(() => setEvents([]));
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    if (!form.fullName.trim() || !form.phone.trim() || !form.eventId) {
      setError('Completa todos los campos');
      return;
    }

    const res = await fetch(`http://localhost:4000/api/events/${form.eventId}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName: form.fullName, phone: form.phone })
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.message || 'Error al registrarte');
      return;
    }

    setResult(data);
  };

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-2">Registro de turnos</h1>
      <p className="text-slate-600 mb-6">Regístrate con tu teléfono y recibe tu QR por WhatsApp.</p>

      <form onSubmit={onSubmit} className="bg-white rounded-xl shadow p-5 space-y-4">
        <select
          className="w-full border rounded-lg p-2"
          value={form.eventId}
          onChange={(e) => setForm({ ...form, eventId: e.target.value })}
        >
          <option value="">Selecciona un evento activo</option>
          {events.map((event) => (
            <option key={event.id} value={event.id}>
              {event.name} - {event.event_date?.slice?.(0, 10)}
            </option>
          ))}
        </select>
        <input
          className="w-full border rounded-lg p-2"
          placeholder="Nombre completo"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
        />
        <input
          className="w-full border rounded-lg p-2"
          placeholder="Teléfono (ej. +525512345678)"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />

        <button className="w-full bg-indigo-600 text-white rounded-lg px-4 py-2 font-medium">Registrar turno</button>
      </form>

      {error && <p className="mt-4 p-3 rounded bg-red-100 text-red-700">{error}</p>}

      {result && (
        <section className="mt-4 bg-white rounded-xl shadow p-5">
          <h2 className="font-semibold text-lg">¡Registro confirmado!</h2>
          <p>Turno: <strong>{result.turnoNumero}</strong></p>
          <p>Hora estimada: <strong>{result.estimatedAt}</strong></p>
          <img src={result.qrDataUrl} alt="Código QR" className="w-48 mt-3" />
        </section>
      )}
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
