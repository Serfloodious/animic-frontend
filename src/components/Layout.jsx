import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Layout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth/login'); // ออกจากระบบแล้วให้ไปหน้า Login
  };

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-gray-100 text-gray-900">
      <header className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-2 bg-white px-4 py-3 shadow">
        <Link to="/dashboard" className="text-2xl font-bold text-red-500">
          Animic
        </Link>
        <nav className="flex flex-1 flex-wrap items-center justify-center gap-1">
          <Link to="/dashboard" className="rounded px-3 py-2 transition hover:bg-gray-100">แดชบอร์ด</Link>
          <Link to="/animes" className="rounded px-3 py-2 transition hover:bg-gray-100">อนิเมะ</Link>
          <Link to="/comics" className="rounded px-3 py-2 transition hover:bg-gray-100">คอมมิก</Link>
          <Link to="/profile" className="rounded px-3 py-2 transition hover:bg-gray-100">โปรไฟล์</Link>
        </nav>
        <button
          onClick={handleLogout}
          className="rounded bg-red-500 px-4 py-2 text-white transition hover:bg-red-600"
        >
          ออกจากระบบ
        </button>
      </header>

      <main className="min-h-0 flex-1 overflow-auto p-6">
        <Outlet />
      </main>
    </div>
  );
}