import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import SiswaPage from './pages/SiswaPage.jsx';
import SiswaFormPage from './pages/SiswaFormPage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-100 text-slate-800 pb-8">
        <Navbar />
        <main className="max-w-4xl mx-auto px-4">
          <Routes>
            <Route path="/" element={<SiswaPage />} />
            <Route path="/tambah" element={<SiswaFormPage />} />
            <Route path="/edit/:kode" element={<SiswaFormPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
