import React, { useState } from 'react';

function AddMovieForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [posterURL, setPosterURL] = useState('');
  const [rating, setRating] = useState(5);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!title.trim()) newErrors.title = 'Title is required';
    if (!description.trim()) newErrors.description = 'Description is required';
    if (!posterURL.trim()) {
      newErrors.posterURL = 'Poster URL is required';
    } else if (!posterURL.match(/^https?:\/\/.+\/.+$/)) {
      newErrors.posterURL = 'Please enter a valid URL';
    }
    if (rating < 0 || rating > 10) newErrors.rating = 'Rating must be between 0 and 10';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onAdd({
        title: title.trim(),
        description: description.trim(),
        posterURL: posterURL.trim(),
        rating: parseFloat(rating)
      });

      // Reset form
      setTitle('');
      setDescription('');
      setPosterURL('');
      setRating(5);
      setErrors({});
    }
  };

  return (
    <div className="add-movie-form">
      <h3>Add New Movie</h3>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={errors.title ? 'error' : ''}
            placeholder="Enter movie title"
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={errors.description ? 'error' : ''}
            placeholder="Enter movie description"
            rows="3"
          />
          {errors.description && <span className="error-message">{errors.description}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="posterURL">Poster URL:</label>
          <input
            type="url"
            id="posterURL"
            value={posterURL}
            onChange={(e) => setPosterURL(e.target.value)}
            className={errors.posterURL ? 'error' : ''}
            placeholder="https://example.com/poster.jpg"
          />
          {errors.posterURL && <span className="error-message">{errors.posterURL}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="rating">
            Rating: {rating}
          </label>
          <input
            type="range"
            id="rating"
            min="0"
            max="10"
            step="0.5"
            value={rating}
            onChange={(e) => setRating(parseFloat(e.target.value))}
          />
          {errors.rating && <span className="error-message">{errors.rating}</span>}
        </div>

        <button type="submit" className="submit-btn">
          Add Movie
        </button>
      </form>
    </div>
  );
}

// FIXED: Add default export
export default AddMovieForm;