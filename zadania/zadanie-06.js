const movies = [
  { title: "Arrival", category: "sci-fi", rating: 8.1, watched: true, lengthMinutes: 116 },
  { title: "Whiplash", category: "drama", rating: 8.5, watched: false, lengthMinutes: 107 },
  { title: "Dune", category: "sci-fi", rating: 8.0, watched: false, lengthMinutes: 155 },
  { title: "Inside Out", category: "animation", rating: 8.1, watched: true, lengthMinutes: 95 },
  { title: "The Social Network", category: "drama", rating: 7.8, watched: false, lengthMinutes: 120 }
];

const unwatchedMovies = movies.filter(movie => !movie.watched);
const highlyRatedMovies = movies.filter(movie => movie.rating > 8.0);
const titlesToWatch = unwatchedMovies.map(movie => movie.title);
const shortUnwatchedTitles = unwatchedMovies
  .filter(movie => movie.lengthMinutes <= 120)
  .map(movie => movie.title);

console.log("Nieobejrzane filmy:", unwatchedMovies);
console.log("Filmy z ocena powyzej 8.0:", highlyRatedMovies);
console.log("Tytuly do obejrzenia:", titlesToWatch);
console.log("Wlasne rozszerzenie - nieobejrzane filmy do 120 minut:", shortUnwatchedTitles);
console.log("Komentarz: dziala filtrowanie filmow; rozszerzylem katalog o czas trwania; najtrudniejsze bylo wybranie sensownego zbioru do mapowania.");
