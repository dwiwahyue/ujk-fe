import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="bg-white border-b border-slate-200 mb-6">
      <nav className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <span className="font-bold text-slate-900">Daftar Siswa</span>
        <div className="flex gap-4 text-sm font-medium">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900'
            }
          >
            Data Siswa
          </NavLink>
          <NavLink
            to="/tambah"
            className={({ isActive }) =>
              isActive ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900'
            }
          >
            Tambah Siswa
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
