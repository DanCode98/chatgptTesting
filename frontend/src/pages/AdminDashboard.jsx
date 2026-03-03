import { useEffect, useState } from 'react';
import api from '../services/api';

export default function AdminDashboard() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const load = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await api.get('/events', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEvents(response.data);
    };

    load();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Panel de Eventos</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {events.map((event) => (
          <div key={event.id} className="bg-white p-4 rounded shadow">
            <h2 className="font-semibold">{event.name}</h2>
            <p>Fecha: {event.event_date}</p>
            <p>Turnos registrados: {event.registered}/{event.max_slots}</p>
            <p>Turnos usados: {event.used_slots}</p>
            <p>Estado: {event.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
