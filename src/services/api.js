import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message;
    return Promise.reject(new Error(message));
  }
);

export const getSiswa = () => api.get('/siswa');
export const getJurusan = () => api.get('/jurusan');
export const addSiswa = (data) => api.post('/siswa', data);
export const updateSiswa = (kode, data) => api.put(`/siswa/${encodeURIComponent(kode)}`, data);
export const deleteSiswa = (kode) => api.delete(`/siswa/${encodeURIComponent(kode)}`);
