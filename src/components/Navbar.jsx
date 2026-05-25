import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui';

export default function Navbar() {
  const { developer, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav className="bg-slate-900 border-b border-slate-800 px-6 py-3 flex items-center justify-between">
      <Link to="/" className="text-indigo-400 font-bold text-lg tracking-tight">
        logflow
      </Link>
      {developer && (
        <div className="flex items-center gap-4">
          <span className="text-slate-400 text-sm">{developer.username}</span>
          <Button variant="ghost" size="sm" onClick={handleLogout}>Logout</Button>
        </div>
      )}
    </nav>
  );
}
