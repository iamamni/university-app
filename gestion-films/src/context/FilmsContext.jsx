import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import * as api from '../api/films';

const FilmsContext = createContext();

export function FilmsProvider({ children }) {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFilms = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.getFilms();
      setFilms(data);
      setError(null);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchFilms(); }, [fetchFilms]);

  const addFilm = async (film) => {
    const created = await api.addFilm(film);
    setFilms(prev => [...prev, created]);
    return created;
  };

  const updateFilm = async (id, film) => {
    const updated = await api.updateFilm(id, film);
    setFilms(prev => prev.map(f => f.id === id ? updated : f));
    return updated;
  };

  const removeFilm = async (id) => {
    await api.deleteFilm(id);
    setFilms(prev => prev.filter(f => f.id !== id));
  };

  const getFilmById = (id) => films.find(f => String(f.id) === String(id));

  return (
    <FilmsContext.Provider value={{ films, loading, error, fetchFilms, addFilm, updateFilm, removeFilm, getFilmById }}>
      {children}
    </FilmsContext.Provider>
  );
}

export const useFilms = () => useContext(FilmsContext);