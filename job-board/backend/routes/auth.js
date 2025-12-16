const router = require("express").Router();
const User = require(".../models/User");
const bcrypt = require("bcryptjs");

router.post("/register", async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);
  await new User({...req.body, password: hashed}).save();
  res.send("User Registered");
});

module.exports = router;
