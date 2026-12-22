import { useEffect, useState } from 'react';

const EMPTY = { kode_siswa: '', nama_siswa: '', alamat_siswa: '', tgl_siswa: '', id_jurusan: '' };

export default function SiswaForm({ jurusan, selected, onSave, onCancel }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => setForm(selected ?? EMPTY), [selected]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    if (await onSave(form)) setForm(EMPTY);
  }

  return (
    <form onSubmit={submit} className="grid gap-3 bg-white p-5 rounded-lg shadow-sm mb-6">
      <label className="grid gap-1 font-semibold text-sm text-slate-700">Kode Siswa
        <input
          name="kode_siswa"
          value={form.kode_siswa}
          onChange={change}
          maxLength={10}
          disabled={!!selected}
          required
          className="px-3 py-2 border border-slate-300 rounded text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100 disabled:text-slate-500"
        />
      </label>
      <label className="grid gap-1 font-semibold text-sm text-slate-700">Nama Siswa
        <input
          name="nama_siswa"
          value={form.nama_siswa}
          onChange={change}
          maxLength={100}
          required
          className="px-3 py-2 border border-slate-300 rounded text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </label>
      <label className="grid gap-1 font-semibold text-sm text-slate-700">Alamat Siswa
        <input
          name="alamat_siswa"
          value={form.alamat_siswa}
          onChange={change}
          maxLength={255}
          required
          className="px-3 py-2 border border-slate-300 rounded text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </label>
      <label className="grid gap-1 font-semibold text-sm text-slate-700">Tanggal Lahir Siswa
        <input
          type="date"
          name="tgl_siswa"
          value={form.tgl_siswa}
          onChange={change}
          required
          className="px-3 py-2 border border-slate-300 rounded text-sm font-normal focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </label>
      <label className="grid gap-1 font-semibold text-sm text-slate-700">Jurusan Siswa
        <select
          name="id_jurusan"
          value={form.id_jurusan}
          onChange={change}
          required
          className="px-3 py-2 border border-slate-300 rounded text-sm font-normal bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">-- Pilih Jurusan --</option>
          {jurusan.map((j) => (
            <option key={j.id_jurusan} value={j.id_jurusan}>{j.nama_jurusan}</option>
          ))}
        </select>
      </label>
      <div className="flex gap-2 pt-1">
        <button
          type="submit"
          className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium cursor-pointer transition-colors"
        >
          {selected ? 'Update' : 'Tambah'}
        </button>
        {selected && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded bg-slate-500 hover:bg-slate-600 text-white text-sm font-medium cursor-pointer transition-colors"
          >
            Batal
          </button>
        )}
      </div>
    </form>
  );
}
