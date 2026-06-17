<img width="1920" height="1085" alt="Screenshot 2026-06-17 at 10 17 57 AM" src="https://github.com/user-attachments/assets/b6cc660b-7460-4644-ad03-8d08bbcf969f" /><img width="1920" height="1087" alt="Screenshot 2026-06-17 at 10 11 13 AM" src="https://github.com/user-attachments/assets/f4f1c1ec-9696-429c-a4d9-da1f513ab149" /># 🤖 AI Mock Interview & Resume Analyzer

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge\&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge\&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge\&logo=typescript)
![Express](https://img.shields.io/badge/Express.js-5-green?style=for-the-badge\&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-7-green?style=for-the-badge\&logo=mongodb)
![Ollama](https://img.shields.io/badge/Ollama-Local%20LLM-orange?style=for-the-badge)

### 🚀 AI Powered Interview Preparation Platform

Upload your resume, receive AI-powered analysis, practice mock interviews, and improve your chances of landing your dream job.

</div>

---

# ✨ Features

## 🔐 Authentication

* Email & Password Registration/Login
* GitHub OAuth Login
* JWT Authentication
* Protected Routes
* User Profile Management

---

## 📄 Resume Analysis

* Upload PDF or DOCX resumes
* Automatic text extraction
* AI-powered resume evaluation
* Resume score (0-100)
* Skills detection
* Missing skills identification
* Strengths & improvement suggestions
* AI generated professional summary
* Resume re-analysis anytime

---

## 🎤 AI Mock Interviews

Generate customized interview sessions based on:

* Job Role
* Experience Level
* Interview Type

Supports:

* Technical Interviews
* Behavioral Interviews
* Mixed Interviews

Features:

* AI generated questions
* Answer evaluation
* Score for every answer
* Personalized feedback
* Keyword analysis
* Overall interview score
* Interview history

---

# 🛠 Tech Stack

## Frontend

* Next.js 16
* React 19
* TypeScript
* Tailwind CSS
* React Hook Form
* Axios
* React Hot Toast
* Lucide React

---

## Backend

* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* Passport.js
* bcryptjs
* Multer

---

## AI

* Ollama
* llama3.2 Model

---

## Storage

* Cloudinary

---

## File Processing

* pdf-parse
* Mammoth (DOCX parser)

---

# 📁 Project Structure

```
AI-Mock-Interview/
│
├── client/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   ├── lib/
│   ├── types/
│   └── public/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   └── server.js
│
└── README.md
```

---

# 🏗 Architecture

```
                    User
                      │
                      ▼
            Next.js Frontend
                      │
                  Axios API
                      │
                      ▼
              Express Backend
                      │
        ┌─────────────┼──────────────┐
        │             │              │
        ▼             ▼              ▼
    MongoDB      Cloudinary      Ollama AI
        │             │              │
        └─────────────┴──────────────┘
                      │
                      ▼
                  Response
```

---

# 🔄 Application Flow

## Resume Upload

```
User Uploads Resume
          │
          ▼
    Multer Validation
          │
          ▼
 PDF Parse / Mammoth
          │
          ▼
     Extracted Text
          │
          ▼
      Ollama AI
          │
          ▼
 Resume Analysis JSON
          │
          ▼
 Cloudinary Upload
          │
          ▼
 MongoDB Storage
          │
          ▼
 Results Displayed
```

---

## Interview Flow

```
Select Role
      │
      ▼
Generate Questions
      │
      ▼
Answer Questions
      │
      ▼
AI Evaluation
      │
      ▼
Score + Feedback
      │
      ▼
Overall Result
```

---

# 🗄 Database Models

## User

```javascript
{
  name,
  email,
  password,
  createdAt,
  updatedAt
}
```

---

## Resume

```javascript
{
  userId,
  fileName,
  fileUrl,
  extractedText,
  analysis:{
      score,
      strengths,
      improvements,
      missingSkills,
      skills,
      summary
  }
}
```

---

## Interview

```javascript
{
  userId,
  resumeId,
  role,
  difficulty,
  type,
  questions,
  answers,
  overallScore,
  overallFeedback,
  status
}
```

---

# 🤖 AI Integration

The project uses **Ollama** running locally.

### Resume Analysis

```
Resume
   │
   ▼
Extract Text
   │
   ▼
Prompt → Ollama
   │
   ▼
Score
Skills
Strengths
Improvements
Summary
```

---

### Interview Generation

```
Role + Difficulty + Type
            │
            ▼
        Ollama AI
            │
            ▼
    Five Interview Questions
```

---

### Answer Evaluation

```
Question + User Answer
            │
            ▼
        Ollama AI
            │
            ▼
Score
Feedback
Keywords
```

---

# 🔐 Security Features

* JWT Authentication
* Password Hashing (bcryptjs)
* Protected API Routes
* OAuth Authentication
* File Validation
* CORS Protection
* User-specific Data Access
* Secure Cloud Storage

---

# 📡 API Endpoints

## Authentication

```
POST /api/auth/register

POST /api/auth/login

GET /api/auth/me

GET /api/auth/github

GET /api/auth/github/callback

PUT /api/auth/update-profile
```

---

## Resume

```
POST /api/resume/upload

GET /api/resume

DELETE /api/resume/:id

POST /api/resume/reanalyze/:id
```

---

## Interview

```
POST /api/interview/generate

POST /api/interview/submit-answer

POST /api/interview/complete

GET /api/interview
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/yourusername/ai-mock-interview.git

cd ai-mock-interview
```

---

## Backend Setup

```bash
cd server

npm install

npm run dev
```

Runs on

```
http://localhost:8000
```

---

## Frontend Setup

```bash
cd client

npm install

npm run dev
```

Runs on

```
http://localhost:3000
```

---

# ⚙ Environment Variables

## Server (.env)

```env
PORT=8000

MONGO_URI=

JWT_SECRET=

GITHUB_CLIENT_ID=

GITHUB_CLIENT_SECRET=

CLOUDINARY_CLOUD_NAME=

CLOUDINARY_API_KEY=

CLOUDINARY_API_SECRET=

OLLAMA_BASE_URL=http://localhost:11434
```

---

## Client (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

---

# 📸 Screenshots

Add screenshots here.

```
Home Page
<img width="1919" height="1084" alt="Screenshot 2026-06-17 at 10 11 41 AM" src="https://github.com/user-attachments/assets/a34c5218-44e5-4bb5-940a-bb5ad9e20faf" />

Login Page
<img width="1920" height="1085" alt="Screenshot 2026-06-17 at 10 18 27 AM" src="https://github.com/user-attachments/assets/c4d08f46-5c99-493c-b61e-0849fadec3be" />

Resume Analysis
<img width="3840" height="2172" alt="image" src="https://github.com/user-attachments/assets/ce3f11dd-30cd-4c23-8dde-a385b52aa185" />

Interview Session
<img width="1920" height="1085" alt="Screenshot 2026-06-17 at 10 16 34 AM" src="https://github.com/user-attachments/assets/50169f1c-6e23-4ea0-b2a3-e58118f62f79" />

Final Result
<img width="1920" height="1085" alt="Screenshot 2026-06-17 at 10 17 05 AM" src="https://github.com/user-attachments/assets/912c5b45-5dd0-4bd3-969d-8abaaa9cbdbc" />!

```

---

# 🎯 Future Improvements

* Voice-based interviews
* AI speech analysis
* Webcam emotion detection
* Resume templates
* Multi-language support
* Company-specific interview preparation
* Real-time coding interviews
* AI career roadmap
* Interview leaderboard

---

# 🌟 Why This Project?

This project demonstrates:

* Full Stack Development
* Authentication & Authorization
* File Upload & Processing
* AI Integration
* Cloud Storage
* REST API Design
* MongoDB Database Design
* Modern React & Next.js
* TypeScript
* Production-level Architecture

---

# 🤝 Contributing

1. Fork the repository

2. Create a feature branch

```bash
git checkout -b feature/new-feature
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to the branch

```bash
git push origin feature/new-feature
```

5. Open a Pull Request

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

**Mayank Dagar**

Full Stack Developer | MERN | Next.js | AI Integration

If you found this project helpful, consider giving it a ⭐ on GitHub!

---

<div align="center">

### ⭐ Star this repository if you like it!

Built with ❤️ using Next.js, Express.js, MongoDB, and Ollama

</div>


