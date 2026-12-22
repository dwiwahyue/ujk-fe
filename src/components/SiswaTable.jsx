export default function SiswaTable({ data, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto rounded-lg shadow-sm bg-white">
      <table className="w-full border-collapse text-sm text-left">
        <thead className="bg-slate-50 text-slate-700 font-semibold">
          <tr>
            <th className="border-b border-slate-200 px-3 py-2.5">Kode</th>
            <th className="border-b border-slate-200 px-3 py-2.5">Nama</th>
            <th className="border-b border-slate-200 px-3 py-2.5">Alamat</th>
            <th className="border-b border-slate-200 px-3 py-2.5">Tanggal</th>
            <th className="border-b border-slate-200 px-3 py-2.5">Jurusan</th>
            <th className="border-b border-slate-200 px-3 py-2.5">Aksi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {data.length === 0 && (
            <tr>
              <td colSpan="6" className="px-3 py-4 text-center text-slate-500">
                Belum ada data
              </td>
            </tr>
          )}
          {data.map((s) => (
            <tr key={s.kode_siswa} className="hover:bg-slate-50">
              <td className="px-3 py-2.5">{s.kode_siswa}</td>
              <td className="px-3 py-2.5">{s.nama_siswa}</td>
              <td className="px-3 py-2.5">{s.alamat_siswa}</td>
              <td className="px-3 py-2.5">{s.tgl_siswa}</td>
              <td className="px-3 py-2.5">{s.nama_jurusan}</td>
              <td className="px-3 py-2.5 flex gap-1.5">
                <button
                  onClick={() => onEdit(s)}
                  className="px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium cursor-pointer transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(s.kode_siswa)}
                  className="px-3 py-1.5 rounded bg-red-600 hover:bg-red-700 text-white text-xs font-medium cursor-pointer transition-colors"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
