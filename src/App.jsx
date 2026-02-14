import React, { useState } from 'react';
import './App.css';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import AddMovieForm from './components/AddMovieForm';

function App() {
  // Initial movie data
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "The Shawshank Redemption",
      description: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
      posterURL: "https://m.media-amazon.com/images/I/519NBNHX5BL._AC_.jpg",
      rating: 9.3
    },
    {
      id: 2,
      title: "The Godfather",
      description: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
      posterURL: "https://m.media-amazon.com/images/I/41+1S1E8vVL._AC_.jpg",
      rating: 9.2
    },
    {
      id: 3,
      title: "The Dark Knight",
      description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
      posterURL: "https://m.media-amazon.com/images/I/51FSG7bWqL._AC_.jpg",
      rating: 9.0
    },
    {
      id: 4,
      title: "Pulp Fiction",
      description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
      posterURL: "https://m.media-amazon.com/images/I/71c05lte03L._AC_SY679_.jpg",
      rating: 8.9
    }
  ]);

  const [filterTitle, setFilterTitle] = useState('');
  const [filterRating, setFilterRating] = useState(0);

  // Add new movie
  const addMovie = (newMovie) => {
    setMovies([...movies, { ...newMovie, id: Date.now() }]);
  };

  // Filter movies based on title and rating
  const filteredMovies = movies.filter(movie => {
    const matchesTitle = movie.title.toLowerCase().includes(filterTitle.toLowerCase());
    const matchesRating = movie.rating >= filterRating;
    return matchesTitle && matchesRating;
  });

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎬 Movie App</h1>
        <p>Your personal movie catalog</p>
      </header>

      <div className="app-content">
        <div className="sidebar">
          <Filter 
            filterTitle={filterTitle}
            setFilterTitle={setFilterTitle}
            filterRating={filterRating}
            setFilterRating={setFilterRating}
          />
          
          <AddMovieForm onAdd={addMovie} />
        </div>

        <div className="main">
          <MovieList movies={filteredMovies} />
        </div>
      </div>
    </div>
  );
}

export default App;