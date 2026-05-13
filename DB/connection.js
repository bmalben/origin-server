const mongoose = require('mongoose');

const connection_string = process.env.connection_string;

mongoose.connect(connection_string)
  .then(() => {
    console.log(
      "Movie-App application successfully connected to MongoDB-Atlas"
    );
  })
  .catch((err) => {
    console.log("MongoDB Connection failed...", err);
  });
