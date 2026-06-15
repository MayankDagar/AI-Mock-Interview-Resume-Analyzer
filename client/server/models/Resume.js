const mongoose = require('mongoose')

const resumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fileName: { type: String, required: true },
  fileUrl: { type: String, required: true },
  publicId: { type: String, required: true },
  extractedText: { type: String },
  analysis: {
    score: Number,
    strengths: [String],
    improvements: [String],
    missingSkills: [String],
    skills: [String],
    summary: String,
  },
  createdAt: { type: Date, default: Date.now },
})

module.exports = mongoose.model('Resume', resumeSchema)