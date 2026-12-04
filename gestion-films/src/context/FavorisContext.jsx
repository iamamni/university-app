import { createContext, useContext, useEffect, useState } from 'react';

const FavorisContext = createContext();
const KEY = 'favoris';

export function FavorisProvider({ children }) {
  const [favoris, setFavoris] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) ?? []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(favoris));
  }, [favoris]);

  const toggleFavori = (id) => {
    setFavoris(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const isFavori = (id) => favoris.includes(id);

  return (
    <FavorisContext.Provider value={{ favoris, toggleFavori, isFavori, count: favoris.length }}>
      {children}
    </FavorisContext.Provider>
  );
}

export const useFavoris = () => useContext(FavorisContext);