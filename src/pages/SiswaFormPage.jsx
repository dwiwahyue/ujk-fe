import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import * as api from '../services/api';
import SiswaForm from '../components/SiswaFrom.jsx';

export default function SiswaFormPage() {
  const { kode } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [jurusan, setJurusan] = useState([]);
  const [selected, setSelected] = useState(location.state?.siswa ?? null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.getJurusan().then(setJurusan).catch((e) => setMessage(e.message));
  }, []);

  useEffect(() => {
    if (!kode) {
      setSelected(null);
      return;
    }
    if (location.state?.siswa) {
      setSelected(location.state.siswa);
      return;
    }
    api
      .getSiswa()
      .then((list) => {
        const found = list.find((s) => s.kode_siswa === kode);
        if (!found) {
          navigate('/', { state: { message: `Siswa ${kode} tidak ditemukan` } });
          return;
        }
        setSelected(found);
      })
      .catch((e) => setMessage(e.message));
  }, [kode, location.state, navigate]);

  async function save(form) {
    try {
      const result = selected
        ? await api.updateSiswa(selected.kode_siswa, form)
        : await api.addSiswa(form);
      navigate('/', { state: { message: result.message } });
      return true;
    } catch (e) {
      setMessage(e.message);
      return false;
    }
  }

  return (
    <>
      <h1 className="text-2xl font-bold mb-6 text-slate-900">
        {kode ? 'Edit Siswa' : 'Tambah Siswa'}
      </h1>
      {message && (
        <p className="bg-red-100 text-red-900 px-4 py-2.5 rounded-md mb-4 text-sm font-medium">
          {message}
        </p>
      )}
      <SiswaForm
        jurusan={jurusan}
        selected={selected}
        onSave={save}
        onCancel={() => navigate('/')}
      />
    </>
  );
}
