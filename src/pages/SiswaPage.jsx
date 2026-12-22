import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import * as api from '../services/api';
import SiswaTable from '../components/SiswaTable.jsx';

export default function SiswaPage() {
  const [siswa, setSiswa] = useState([]);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const load = async () => setSiswa(await api.getSiswa());

  useEffect(() => {
    if (location.state?.message) {
      setMessage(location.state.message);
    }
    load().catch((e) => setMessage(e.message));
  }, [location.state]);

  async function remove(kode) {
    if (!window.confirm(`Hapus siswa ${kode}?`)) return;
    try {
      const result = await api.deleteSiswa(kode);
      setMessage(result.message);
      await load();
    } catch (e) {
      setMessage(e.message);
    }
  }

  function handleEdit(s) {
    navigate(`/edit/${encodeURIComponent(s.kode_siswa)}`, { state: { siswa: s } });
  }

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Data Siswa</h1>
        <Link
          to="/tambah"
          className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
        >
          + Tambah Siswa
        </Link>
      </div>
      {message && (
        <p className="bg-sky-100 text-sky-900 px-4 py-2.5 rounded-md mb-4 text-sm font-medium">
          {message}
        </p>
      )}
      <SiswaTable data={siswa} onEdit={handleEdit} onDelete={remove} />
    </>
  );
}
