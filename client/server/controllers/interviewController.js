const Interview = require('../models/Interview')
const Resume = require('../models/Resume')

const OLLAMA_URL = 'http://localhost:11434/api/generate'
const OLLAMA_MODEL = 'llama3.2'

const askOllama = async (prompt) => {
  const res = await fetch(OLLAMA_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: OLLAMA_MODEL, prompt, stream: false })
  })
  const data = await res.json()
  return data.response
}

const parseJSON = (raw, fallback) => {
  try {
    const jsonMatch = raw.match(/\{[\s\S]*\}/) || raw.match(/\[[\s\S]*\]/)
    return jsonMatch ? JSON.parse(jsonMatch[0]) : fallback
  } catch {
    return fallback
  }
}

// Generate questions
exports.generateQuestions = async (req, res) => {
  try {
    const { resumeId, role, difficulty, type } = req.body

    let resumeText = ''
    if (resumeId) {
      const resume = await Resume.findById(resumeId)
      if (resume) resumeText = resume.extractedText?.slice(0, 2000) || ''
    }

    const prompt = `Generate exactly 5 interview questions for a ${difficulty}-level ${role} position.
Question type: ${type}
${resumeText ? `Resume context:\n${resumeText}` : ''}

Return ONLY a JSON array of 5 strings, no markdown, no backticks, no explanation:
["question1", "question2", "question3", "question4", "question5"]`

    const raw = await askOllama(prompt)

    const fallback = [
      `Tell me about your experience as a ${role}.`,
      `What are your key strengths for this ${role} role?`,
      `Describe a challenging project you worked on.`,
      `Where do you see yourself in 5 years?`,
      `Why do you want this ${role} position?`
    ]

    let questions
    try {
      const match = raw.match(/\[[\s\S]*?\]/)
      questions = match ? JSON.parse(match[0]) : fallback
      if (!Array.isArray(questions) || questions.length === 0) questions = fallback
    } catch {
      questions = fallback
    }

    // Create interview session
    const interview = await Interview.create({
      userId: req.user.id,
      resumeId: resumeId || null,
      role, difficulty, type,
      questions,
      status: 'in-progress'
    })

    res.status(201).json({ interview })
  } catch (error) {
    console.error('Generate questions error:', error.message)
    res.status(500).json({ message: error.message || 'Failed to generate questions' })
  }
}

// Submit answer and get AI evaluation
exports.submitAnswer = async (req, res) => {
  try {
    const { interviewId, questionIndex, answer } = req.body

    const interview = await Interview.findById(interviewId)
    if (!interview) return res.status(404).json({ message: 'Interview not found' })

    const question = interview.questions[questionIndex]

    const prompt = `Evaluate this interview answer and return ONLY a JSON object, no markdown, no backticks:

Question: ${question}
Answer: ${answer}

{
  "score": <number 1-10>,
  "feedback": "<2-3 sentences of constructive feedback>",
  "keywords": ["keyword1", "keyword2", "keyword3"]
}`

    const raw = await askOllama(prompt)
    const evaluation = parseJSON(raw, {
      score: 7,
      feedback: 'Good answer. Keep practicing to improve your responses.',
      keywords: []
    })

    // Save answer
    interview.answers.push({
      question,
      answer,
      score: evaluation.score,
      feedback: evaluation.feedback,
      keywords: evaluation.keywords || []
    })

    await interview.save()

    res.json({ evaluation })
  } catch (error) {
    console.error('Submit answer error:', error.message)
    res.status(500).json({ message: error.message || 'Failed to evaluate answer' })
  }
}

// Complete interview and get overall feedback
exports.completeInterview = async (req, res) => {
  try {
    const { interviewId } = req.body
    const interview = await Interview.findById(interviewId)
    if (!interview) return res.status(404).json({ message: 'Interview not found' })

    const avgScore = interview.answers.length > 0
      ? interview.answers.reduce((sum, a) => sum + a.score, 0) / interview.answers.length
      : 5

    const prompt = `Based on these interview answers, give overall feedback. Return ONLY a JSON object, no markdown, no backticks:

${interview.answers.map((a, i) => `Q${i+1}: ${a.question}\nA: ${a.answer}\nScore: ${a.score}/10`).join('\n\n')}

{
  "overallScore": <number 1-100>,
  "overallFeedback": "<3-4 sentences of overall performance feedback>"
}`

    const raw = await askOllama(prompt)
    const overall = parseJSON(raw, {
      overallScore: Math.round(avgScore * 10),
      overallFeedback: 'Good overall performance. Keep practicing to improve your interview skills.'
    })

    interview.overallScore = overall.overallScore
    interview.overallFeedback = overall.overallFeedback
    interview.status = 'completed'
    await interview.save()

    res.json({ interview })
  } catch (error) {
    console.error('Complete interview error:', error.message)
    res.status(500).json({ message: error.message || 'Failed to complete interview' })
  }
}

// Get all interviews
exports.getInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({ userId: req.user.id }).sort({ createdAt: -1 })
    res.json(interviews)
  } catch (error) {
    res.status(500).json({ message: 'Server Error' })
  }
}

exports.clearInterviews = async (req, res) => {
  try {
    await Interview.deleteMany({ userId: req.user.id })
    res.json({ message: 'Interview history cleared' })
  } catch (error) {
    res.status(500).json({ message: 'Server Error' })
  }
}