const users = require("../Model/userModel");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  console.log("inside register function");
  const { userName, email, password } = req.body;
  try {
    // check the user already exist or not
    const existingUser = await users.findOne({ email });
    if (existingUser) {
      res.status(406).json("user already exist");
    } else {
      const newUser = new users({
        userName,
        email,
        password
      });
      await newUser.save();
      res.status(200).json(newUser);
    }
  } catch (err) {
    res.status(401).json(err);
  }
};

exports.login = async (req, res) => {
  console.log("inside login function");
  const { email, password } = req.body;
  try {
    // check the user already exist or not
    const existingUser = await users.findOne({ email, password });
    if (existingUser) {
      //generate token
      const token = jwt.sign(
        { userId: existingUser._id },
        process.env.jwt_secret
      );
      res.status(200).json({ existingUser, token });
    } else {
      res.status(406).json("inavlid email/password");
    }
  } catch (err) {
    res.status(401).json(err);
  }
};
