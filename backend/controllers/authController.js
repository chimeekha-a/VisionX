const User = require('../models/User');

exports.register = async (req, res) => {
  try {
    const { username, password, role } = req.body;
    
    // Convert UI display names to database-friendly roles
    let finalRole = role.toLowerCase();
    if (finalRole === 'administrator') finalRole = 'admin';
    if (finalRole === 'field worker') finalRole = 'worker';

    const userExists = await User.findOne({ username });
    if (userExists) return res.status(400).json({ success: false, message: "User exists" });

    const newUser = new User({ username, password, role: finalRole });
    await newUser.save();
    res.status(201).json({ success: true, message: "Registration successful!" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username, password });
    if (user) {
      res.json({ success: true, username: user.username, role: user.role });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: "Login Error" });
  }
};