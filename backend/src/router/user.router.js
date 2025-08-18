const express = require('express')
const {signup , login , profile} = require('../controller/user.controller')
const verify = require('../middleware/authMiddleware')
const router = express.Router()

router.post('/signup',signup)
router.post('/login',login)
router.get('/',verify,profile)


module.exports = router