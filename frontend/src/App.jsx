import { Link, Route, Routes } from 'react-router-dom';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import ValidateTurnPage from './pages/ValidateTurnPage';

export default function App() {
  return (
    <div className="min-h-screen p-6">
      <nav className="flex gap-3 mb-6 text-sm">
        <Link className="underline" to="/">Registro</Link>
        <Link className="underline" to="/login">Login</Link>
        <Link className="underline" to="/admin">Dashboard</Link>
        <Link className="underline" to="/validate">Validar Turno</Link>
      </nav>

      <Routes>
        <Route path="/" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/validate" element={<ValidateTurnPage />} />
      </Routes>
    </div>
  );
}
