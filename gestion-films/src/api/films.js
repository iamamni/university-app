import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:3000/films' });

export const getFilms    = ()         => api.get('/').then(r => r.data);
export const getFilm     = (id)       => api.get(`/${id}`).then(r => r.data);
export const addFilm     = (film)     => api.post('/', film).then(r => r.data);
export const updateFilm  = (id, film) => api.put(`/${id}`, film).then(r => r.data);
export const deleteFilm  = (id)       => api.delete(`/${id}`).then(r => r.data);