const natural = require("natural");

const defaultSkills = [
  "javascript",
  "node",
  "express",
  "react",
  "mongodb",
  "sql",
  "python",
  "java",
  "c++",
  "typescript",
  "aws",
  "docker",
  "kubernetes",
  "git",
  "html",
  "css",
  "rest",
  "graphql",
  "linux",
  "devops",
];

const normalizeText = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const extractSkillsFromResume = (text, skillKeywords = defaultSkills) => {
  if (!text || typeof text !== "string") return [];

  const normalized = normalizeText(text);
  const tokenizer = new natural.WordTokenizer();
  const tokens = tokenizer.tokenize(normalized);
  const stemmer = natural.PorterStemmer;

  const stemmedTokens = tokens.map((token) => stemmer.stem(token));

  const skillSet = new Set();
  const normalizedSkillMap = skillKeywords.reduce((acc, skill) => {
    acc[stemmer.stem(skill.toLowerCase())] = skill;
    return acc;
  }, {});

  stemmedTokens.forEach((token) => {
    if (normalizedSkillMap[token]) {
      skillSet.add(normalizedSkillMap[token]);
    }
  });

  return Array.from(skillSet);
};

const detectMissingSkills = (detectedSkills = [], requiredSkills = []) => {
  if (!Array.isArray(requiredSkills) || requiredSkills.length === 0) return [];

  const normalizedRequired = requiredSkills.map((s) => s.toLowerCase());
  const normalizedDetected = detectedSkills.map((s) => s.toLowerCase());

  return normalizedRequired
    .filter((skill) => !normalizedDetected.includes(skill))
    .map((skill) => skill);
};

const calculateATSScore = (detectedSkills = [], requiredSkills = []) => {
  const total = requiredSkills.length || defaultSkills.length;
  const target = requiredSkills.length ? requiredSkills : defaultSkills;
  const matched = detectedSkills.filter((skill) =>
    target.map((s) => s.toLowerCase()).includes(skill.toLowerCase())
  );
  const score = total === 0 ? 0 : Math.round((matched.length / total) * 100);
  return Math.min(Math.max(score, 0), 100);
};

const generateSuggestions = (detectedSkills = [], requiredSkills = []) => {
  const missing = detectMissingSkills(detectedSkills, requiredSkills);

  const suggestions = [];
  if (missing.length) {
    suggestions.push(
      `Consider adding the following keywords/skills: ${missing.join(", ")} to improve ATS match.`
    );
  }

  if (detectedSkills.length === 0) {
    suggestions.push(
      "We could not detect any skills in the resume text. Make sure skills are listed clearly in the resume."
    );
  }

  suggestions.push(
    "Use bullet points and include context for each skill (projects, tools, results) to improve ATS scoring."
  );

  return suggestions;
};

module.exports = {
  extractSkillsFromResume,
  detectMissingSkills,
  calculateATSScore,
  generateSuggestions,
};
