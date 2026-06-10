const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    filename: { type: String, required: true },
    text: { type: String, default: "" },
    analysis: {
      score: { type: Number, default: 0 },
      detectedSkills: { type: [String], default: [] },
      missingSkills: { type: [String], default: [] },
      suggestions: { type: [String], default: [] },
    },
  },
  { timestamps: true }
);

const Resume = mongoose.model("Resume", resumeSchema);

module.exports = Resume;
