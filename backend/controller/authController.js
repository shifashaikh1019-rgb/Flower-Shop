const User = require("../models/User");

// Register User
exports.registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const newUser = new User({ name, email, password });
    await newUser.save();
    res.json({ message: "User Registered" });
  } catch (err) {
    res.status(500).json({ error: "Registration failed" });
  }
};

// Login User
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email, password }); // plain text check
    if (user) {
      res.json({ message: "Login Success", user });
    } else {
      res.json({ message: "Invalid Credentials" });
    }
  } catch (err) {
    res.status(500).json({ error: "Login failed" });
  }
};
