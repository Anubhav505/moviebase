const express = require('express')
const router = express.Router()
const { getPopular, searchMovies, getDetail } = require('../controllers/movieController')

router.get('/popular', getPopular)
router.get('/search', searchMovies)
router.get('/detail', getDetail)

module.exports = router