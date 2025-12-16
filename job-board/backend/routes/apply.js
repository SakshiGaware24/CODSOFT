const router = require("express").Router();
const Application = require("../models/Application");

router.post("/", async (req, res) => {
  await new Application(req.body).save();
  res.send("Applied Successfully");
});

module.exports = router;
