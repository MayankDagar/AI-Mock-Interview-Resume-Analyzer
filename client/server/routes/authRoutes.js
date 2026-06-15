const express = require('express')
const router = express.Router()
const { registerUser, loginUser, getMe, updateProfile } = require('../controllers/authController')
const protect = require('../middleware/authMiddleware')
const passport = require('../config/passport')
const jwt = require('jsonwebtoken')
const { registerUser, loginUser, getMe, updateProfile, deleteAccount } = require('../controllers/authController')

router.put('/update-profile', protect, updateProfile)
router.delete('/delete-account', protect, deleteAccount)

router.get('/github',
  passport.authenticate('github', { scope: ['user:email'] })
)

router.get('/github/callback',
  passport.authenticate('github', { session: false, failureRedirect: `${process.env.CLIENT_URL}/login` }),
  (req, res) => {
    const token = jwt.sign({ id: req.user._id }, process.env.JWT_SECRET, { expiresIn: '30d' })
    res.redirect(`${process.env.CLIENT_URL}/auth/callback?token=${token}`)
  }
)
router.post('/register', registerUser)
router.post('/login', loginUser)
router.get('/me', protect, getMe)

module.exports = router