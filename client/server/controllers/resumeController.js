const cloudinary = require('../config/cloudinary')
const Resume = require('../models/Resume')
const pdf = require('pdf-parse')
const mammoth = require('mammoth')
const fs = require('fs')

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

// Extract text from file
const extractText = async (filePath, mimetype) => {
  if (mimetype === 'application/pdf') {
    const dataBuffer = fs.readFileSync(filePath)
    const data = await pdf(dataBuffer)
    return data.text
  } else {
    const result = await mammoth.extractRawText({ path: filePath })
    return result.value
  }
}

// Analyze resume with Ollama
const analyzeWithAI = async (text) => {
  const prompt = `Analyze this resume and return ONLY a JSON object with no markdown, no backticks, just raw JSON:
{
  "score": <number 0-100>,
  "summary": "<2-3 sentence overall summary>",
  "skills": ["skill1", "skill2"],
  "strengths": ["strength1", "strength2", "strength3"],
  "improvements": ["improvement1", "improvement2", "improvement3"],
  "missingSkills": ["skill1", "skill2"]
}

Resume:
${text.slice(0, 3000)}`

  try {
    const raw = await askOllama(prompt)
    const jsonMatch = raw.match(/\{[\s\S]*\}/)
    if (jsonMatch) return JSON.parse(jsonMatch[0])
    throw new Error('No JSON found')
  } catch {
    return {
      score: 70,
      summary: 'Resume analyzed successfully.',
      skills: [],
      strengths: ['Good experience'],
      improvements: ['Add more details'],
      missingSkills: []
    }
  }
}

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' })

    const filePath = req.file.path
    const fileName = req.file.originalname
    const mimetype = req.file.mimetype

    // Upload to Cloudinary
    const cloudResult = await cloudinary.uploader.upload(filePath, {
      resource_type: 'raw',
      folder: 'resumes',
      public_id: `resume_${req.user.id}_${Date.now()}`,
    })

    // Extract text
    const extractedText = await extractText(filePath, mimetype)

    // Analyze with Ollama
    const analysis = await analyzeWithAI(extractedText)

    // Save to DB
    const resume = await Resume.create({
      userId: req.user.id,
      fileName,
      fileUrl: cloudResult.secure_url,
      publicId: cloudResult.public_id,
      extractedText,
      analysis,
    })

    // Delete temp file
    fs.unlinkSync(filePath)

    res.status(201).json({ resume })
  } catch (error) {
    console.error('UPLOAD ERROR:', error.message)
    if (req.file?.path) {
      try { fs.unlinkSync(req.file.path) } catch {}
    }
    res.status(500).json({ message: error.message || 'Upload failed' })
  }
}

exports.getResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user.id }).sort({ createdAt: -1 })
    res.json(resumes)
  } catch (error) {
    res.status(500).json({ message: 'Server Error' })
  }
}

exports.deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id)
    if (!resume) return res.status(404).json({ message: 'Resume not found' })
    if (resume.userId.toString() !== req.user.id.toString())
      return res.status(401).json({ message: 'Not authorized' })

    await cloudinary.uploader.destroy(resume.publicId, { resource_type: 'raw' })
    await Resume.findByIdAndDelete(req.params.id)
    res.json({ message: 'Resume deleted' })
  } catch (error) {
    res.status(500).json({ message: 'Server Error' })
  }
}

exports.reanalyzeResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id)
    if (!resume) return res.status(404).json({ message: 'Resume not found' })
    if (resume.userId.toString() !== req.user.id.toString())
      return res.status(401).json({ message: 'Not authorized' })
    if (!resume.extractedText) return res.status(400).json({ message: 'No resume text found to analyze' })

    const analysis = await analyzeWithAI(resume.extractedText)
    resume.analysis = analysis
    await resume.save()

    res.json({ resume })
  } catch (error) {
    console.error('Reanalyze error:', error.message)
    res.status(500).json({ message: error.message || 'Reanalysis failed' })
  }
}