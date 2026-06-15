const mongoose = require('mongoose')

const answerSchema = new mongoose.Schema({
  question: String,
  answer: String,
  score: Number,
  feedback: String,
  keywords: [String],
})

const interviewSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  resumeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Resume' },
  role: { type: String, required: true },
  difficulty: { type: String, enum: ['Entry', 'Mid', 'Senior'], default: 'Mid' },
  type: { type: String, enum: ['Behavioral', 'Technical', 'Mixed'], default: 'Mixed' },
  questions: [String],
  answers: [answerSchema],
  overallScore: Number,
  overallFeedback: String,
  status: { type: String, enum: ['in-progress', 'completed'], default: 'in-progress' },
  createdAt: { type: Date, default: Date.now },
})

module.exports = mongoose.model('Interview', interviewSchema)