const jwt = require('jsonwebtoken')
require('dotenv').config()

 function generateTokenAndCokies  (res,userId){
    let secrect = process.env.JWT_SECRECT
    console.log(secrect);
    

    const token = jwt.sign({userId},secrect,{
        expiresIn:'30d'
    })

    res.cookie('token',token,{
        httpOnly:true,
        secure:false,
        sameSite:'strict',
        maxAge:24 * 60 * 60 * 1000
    })

    return token

}

module.exports = generateTokenAndCokies