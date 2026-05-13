const movies = require('../Model/moviesModel')
const favorites = require('../Model/favoriteModel')

// getAllMovies
exports.getAllMovies=async(req,res)=>{
    console.log("inside get all movies function");
    try{
        const allMovies = await movies.find()
        res.status(200).json(allMovies)
    }catch(err){
        res.status(401).json(err)
    }
    
}

// getAMovie

exports.getAMovie = async(req,res)=>{
    console.log("inside get a movie function");
    const {id} = req.params

    try{
        const viewMovie = await movies.findOne({_id:id})
        res.status(200).json(viewMovie)
    }catch(err){
        res.status(401).json(err)
    }
    
}

// addContent

exports.addContentAPI = async (contentData) => {
  try {
    // Get the token from localStorage (if you're using authentication)
    const token = localStorage.getItem('token');
    
    const response = await axios.post(`${BASE_URL}/api/content`, contentData, {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }) // Include token if it exists
      }
    });
    
    return response;
  } catch (error) {
    // Handle different types of errors
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      throw new Error(error.response.data.message || 'Failed to add content');
    } else if (error.request) {
      // The request was made but no response was received
      throw new Error('No response from server. Please try again.');
    } else {
      // Something happened in setting up the request that triggered an Error
      throw new Error('Error setting up request. Please try again.');
    }
  }
};

// Add to favorites
exports.addToFavorites = async (req, res) => {
  try {
    const { movieId } = req.body;
    const userId = req.payload.userId; // From JWT middleware

    // Check if movie exists
    const movie = await movies.findById(movieId);
    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }

    // Add to favorites (unique constraint handles duplicates)
    const favorite = await favorites.create({ userId, movieId });
    
    res.status(201).json({
      success: true,
      message: "Added to favorites",
      favorite
    });

  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Movie already in favorites" });
    }
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Remove from favorites
exports.removeFromFavorites = async (req, res) => {
  try {
    const { movieId } = req.params;
    const userId = req.payload.userId;

    const result = await favorites.findOneAndDelete({ userId, movieId });
    
    if (!result) {
      return res.status(404).json({ message: "Favorite not found" });
    }

    res.json({ success: true, message: "Removed from favorites" });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get user favorites
exports.getUserFavorites = async (req, res) => {
  try {
    const userId = req.payload.userId;
    
    const userFavorites = await favorites.find({ userId })
      .populate('movieId') // Get full movie details
      .sort({ createdAt: -1 });

    res.json({ success: true, favorites: userFavorites });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
