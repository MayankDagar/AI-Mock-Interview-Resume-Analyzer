const express = require('express')
const router = express.Router()
const protect = require('../middleware/authMiddleware')
const {
  generateQuestions,
  submitAnswer,
  completeInterview,
  getInterviews
} = require('../controllers/interviewController')
const { generateQuestions, submitAnswer, completeInterview, getInterviews, clearInterviews } = require('../controllers/interviewController')

router.delete('/clear', protect, clearInterviews)
router.post('/generate', protect, generateQuestions)
router.post('/submit-answer', protect, submitAnswer)
router.post('/complete', protect, completeInterview)
router.get('/', protect, getInterviews)

module.exports = router