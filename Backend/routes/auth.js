const express = require("express");
const User = require("../models/User");
const router = express.Router();

router.post("/signup", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json({ msg: "Signup successful" });
});

router.post("/login", async (req, res) => {
  const user = await User.findOne(req.body);
  if (!user) return res.status(400).json({ msg: "Invalid credentials" });
  res.json({ token: "admin-token" });
});

module.exports = router;
