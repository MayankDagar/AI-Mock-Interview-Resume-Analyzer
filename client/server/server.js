const express = require('express')
const cors = require('cors')
const path = require('path')
require('dotenv').config()

const connectDB = require('./config/db')

connectDB()

const app = express()

app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/resume', require('./routes/resumeRoutes'))
app.use('/api/interview', require('./routes/interviewRoutes'))

app.get('/', (req, res) => res.send('API Running'))

const PORT = process.env.PORT || 8000

app.listen(PORT, () => console.log(`Server running on ${PORT}`))