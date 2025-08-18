const jwt = require('jsonwebtoken')
require('dotenv').config()


 const verifytoken = (req,res,next)=>{
     let secrect = process.env.JWT_SECRECT
    
    const token = req.cookies?.token
    console.log(token)
    if(!token) return res.status(400).json({message:"Unauthorized , No tokent provide"})

        try {
            const decoded = jwt.verify(token,secrect)
            if(!decoded) return req.status(400).json({message:"Unauthorized , No tokent provide"})
                req.userId = decoded.userId
               next()
        } catch (error) {
            console.log(error);
            res.status(500).json({message:"Internal server errror"})
            
        }
}

module.exports = verifytoken