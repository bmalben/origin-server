const express = require("express");
const router = express.Router();
const userController = require("../Controller/userController");
const movieController = require("../Controller/movieController");
const jwtMiddleware = require("../Middleware/jwtMiddleware");

// REGISTER
router.post("/register", userController.register);

//login
router.post("/login", userController.login);

//get all movies
router.get("/getAllMovies", movieController.getAllMovies);

//get a movie
router.get("/main/:id/view",jwtMiddleware, movieController.getAMovie);

// Add new content
router.post('/', jwtMiddleware, async (req, res) => {
  try {
    const content = new movieController({
      Poster: req.body.Poster,
      Title: req.body.Title,
      Year: req.body.Year,
      imdbRating: req.body.imdbRating,
      Rated: req.body.Rated,
      Genre: req.body.Genre,
      Runtime: req.body.Runtime,
      Type: req.body.Type,
      Language: req.body.Language,
      Plot: req.body.Plot,
      Director: req.body.Director,
      Writer: req.body.Writer,
      Actors: req.body.Actors,
      Released: req.body.Released,
      Images: req.body.Images
    });

    const savedContent = await content.save();
    res.status(201).json(savedContent);
  } catch (error) {
    res.status(400).json({ 
      message: error.message || 'Error adding content' 
    });
  }
});

// Favorites routes
router.post('/favorites', jwtMiddleware, movieController.addToFavorites);
router.delete('/favorites/:movieId', jwtMiddleware, movieController.removeFromFavorites);
router.get('/favorites', jwtMiddleware, movieController.getUserFavorites);


module.exports = router;