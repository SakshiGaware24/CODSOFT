const mongoose = require("mongoose");

const ApplicationSchema = new mongoose.Schema({
  jobId: String,
  candidateName: String,
  email: String
});

module.exports = mongoose.model("Application", ApplicationSchema);
