const express = require('express')
const router = express.Router()
const multer = require('multer')
const protect = require('../middleware/authMiddleware')
const { uploadResume, getResumes, deleteResume, reanalyzeResume } = require('../controllers/resumeController')

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
})

const fileFilter = (req, file, cb) => {
  const allowed = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  if (allowed.includes(file.mimetype)) cb(null, true)
  else cb(new Error('Only PDF and DOCX files allowed'), false)
}

const upload = multer({ storage, fileFilter, limits: { fileSize: 10 * 1024 * 1024 } })

router.post('/upload', protect, upload.single('resume'), uploadResume)
router.get('/', protect, getResumes)
router.delete('/:id', protect, deleteResume)
router.post('/reanalyze/:id', protect, reanalyzeResume)

module.exports = router