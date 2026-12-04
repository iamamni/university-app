const realPosters = {
  "Inception": "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
  "The Dark Knight": "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  "Interstellar": "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  "Le Parrain": "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
  "Pulp Fiction": "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
  "Forrest Gump": "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
  "Matrix": "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
  "Le Seigneur des anneaux": "https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg",
  "Gladiator": "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg"
};

export const getPosterUrl = (film) => {
  // 1. If the movie title is in our list, FORCE the real poster
  if (realPosters[film.titre]) {
    return realPosters[film.titre];
  }
  
  // 2. If the API gives a fake placeholder URL (like placehold.co), replace it with a cool random image
  if (film.affiche && (film.affiche.includes('placehold.co') || film.affiche.includes('via.placeholder') || film.affiche.includes('example.com'))) {
    return `https://picsum.photos/seed/${film.id}/300/450`;
  }

  // 3. If it's a real URL added by you in the form, use it!
  if (film.affiche && film.affiche.startsWith('http')) {
    return film.affiche;
  }
  
  // 4. Absolute fallback
  return `https://picsum.photos/seed/${film.id}/300/450`;
};