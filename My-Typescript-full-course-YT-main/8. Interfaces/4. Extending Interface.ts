//extending interface

interface Movie {
  title: string;
  director: string;
  releaseYear: number;
}

interface DetailedMovie extends Movie {
  genre: string;
  rating: number;
}

const myFavoriteMovie: DetailedMovie = {
  title: "Prison Break",
  director: "Paul Scheuring",
  releaseYear: 2008,
  genre: "Action",
  rating: 8.3,
};

console.log(myFavoriteMovie);
