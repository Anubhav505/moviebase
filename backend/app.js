require('dotenv').config()
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')
const movieRoutes = require('./routes/movies')

const app = express()

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: 100,                   // 100 requests per IP
  message: {
    error: 'Too many requests, please try again after 15 minutes'
  }
})

app.use(helmet())
app.use(cors())
app.use(movieRoutes)

app.listen(3000)