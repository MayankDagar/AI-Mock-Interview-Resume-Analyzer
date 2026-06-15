app.use('/api/resume', require('./routes/resumeRoutes'))
const session = require('express-session')
const passport = require('./config/passport')

app.use(session({ secret: process.env.JWT_SECRET, resave: false, saveUninitialized: false }))
app.use(passport.initialize())