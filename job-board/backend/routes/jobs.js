const router = require("express").Router();
const Job = require(".../models/Job");

router.post("/", async (req, res) => {
  const job = new Job(req.body);
  await job.save();
  res.json(job);
});

router.get("/", async (req, res) => {
  res.json(await Job.find());
});

module.exports = router;
