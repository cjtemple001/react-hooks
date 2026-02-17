import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

function MovieDetailsPage({ movies }) {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Find the movie by ID
  const movie = movies.find(m => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="not-found">
        <h2>Movie Not Found</h2>
        <p>The movie you're looking for doesn't exist.</p>
        <Link to="/" className="back-button">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="movie-details-page">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Go Back
      </button>

      <div className="movie-details-container">
        <div className="movie-details-poster">
          <img 
            src={movie.posterURL} 
            alt={movie.title}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/500x750?text=No+Poster';
            }}
          />
        </div>

        <div className="movie-details-info">
          <h1>{movie.title}</h1>
          
          <div className="movie-details-rating">
            <span className="rating-star">★</span>
            <span className="rating-value">{movie.rating.toFixed(1)}/10</span>
          </div>

          <div className="movie-details-description">
            <h3>Description</h3>
            <p>{movie.description}</p>
          </div>

          {movie.trailer && (
            <div className="movie-trailer">
              <h3>Trailer</h3>
              <div className="trailer-container">
                <iframe
                  width="100%"
                  height="400"
                  src={movie.trailer}
                  title={`${movie.title} trailer`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          )}

          <Link to="/" className="home-link">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MovieDetailsPage;