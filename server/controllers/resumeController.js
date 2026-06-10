const fs = require("fs");
const path = require("path");
const pdf = require("pdf-parse");
const Resume = require("../models/resume");
const {
  extractSkillsFromResume,
  calculateATSScore,
  detectMissingSkills,
  generateSuggestions,
} = require("../utils/resumeAnalyzer");

const uploadResume = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Resume file is required" });
    }

    const filePath = path.join(__dirname, "..", "..", "uploads", req.file.filename);
    const dataBuffer = fs.readFileSync(filePath);
    const parsed = await pdf(dataBuffer);

    const text = parsed.text || "";

    const detectedSkills = extractSkillsFromResume(text);
    const score = calculateATSScore(detectedSkills);
    const missingSkills = detectMissingSkills(detectedSkills, []);
    const suggestions = generateSuggestions(detectedSkills, []);

    const resume = await Resume.create({
      user: req.user._id,
      filename: req.file.filename,
      text,
      analysis: { score, detectedSkills, missingSkills, suggestions },
    });

    res.status(201).json({
      resumeId: resume._id,
      score,
      detectedSkills,
      missingSkills,
      suggestions,
    });
  } catch (err) {
    next(err);
  }
};

const analyzeResumeText = async (req, res, next) => {
  try {
    const { text, requiredSkills } = req.body;
    if (!text || typeof text !== "string") {
      return res.status(400).json({ message: "Resume text is required" });
    }

    const required = Array.isArray(requiredSkills) ? requiredSkills : [];
    const detectedSkills = extractSkillsFromResume(text, required);
    const score = calculateATSScore(detectedSkills, required);
    const missingSkills = detectMissingSkills(detectedSkills, required);
    const suggestions = generateSuggestions(detectedSkills, required);

    res.json({ score, detectedSkills, missingSkills, suggestions });
  } catch (err) {
    next(err);
  }
};

const getHistory = async (req, res, next) => {
  try {
    const resumes = await Resume.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(20);

    res.json(resumes);
  } catch (err) {
    next(err);
  }
};

module.exports = { uploadResume, analyzeResumeText, getHistory };
