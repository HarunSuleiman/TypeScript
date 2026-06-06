interface Movie {
  title: string;
  director: string;
  releaseYear: number;
  genre: string;
}

const myFavoriteMovie: Movie = {
  title: "Prison Break",
  director: "Paul Scheuring",
  releaseYear: 2005,
  genre: "Drama",
};
console.log(myFavoriteMovie);