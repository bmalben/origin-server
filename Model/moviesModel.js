const mongoose = require('mongoose');

const movieSchema = mongoose.Schema({
    Title: {
    type: String,
    required: true,
  },
  Year: {
    type: String,
    required: true
  },
  Rated: {
    type: String,
    required: true,
  },
  Released: {
    type: String,
    required: true,
  },
  Runtime: {
    type: String,
    required: true,
  },
  Genre: {
    type: String,
    required: true,
  },
  Director: {
    type: String,
    required: true,
  },
  Writer: {
    type: String,
    required: true,
  },
  Actors: {
    type: String,
    required: true,
  },
  Plot: {
    type: String,
    required: true,
  },
  Language: {
    type: String,
    required: true,
  },
  Poster: {
    type: Array,
    required: true,
  },
  imdbRating: {
    type: String,
    required: true,
  },
  Images: {
    type: Array,
    required: true,
  },
  Type: {
    type: String,
    required: true,
  },
});

const movies = mongoose.model("movies", movieSchema);
module.exports = movies;