const express = require ('express')
const cookies = require('cookie-parser')
require('dotenv').config()
const connectDb = require('../src/config/db')
const authUser = require('../src/router/user.router')
const app = express()

app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cookies())
app.use('/api/auth',authUser)
const PORT = process.env.PORT || 4000


connectDb()
.then(()=>{
    app.listen(PORT ,()=>console.log(`The port has running on ${PORT}`))
})
