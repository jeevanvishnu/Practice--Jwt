const User = require('../models/user.schema')
const bcrypt = require('bcrypt')
const generateTokenAndCokies = require('../utils/generateTokenAndCookies')


 const signup = async (req , res) =>{
    const{name , email , password} = req.body
    const hashedPasssword = await bcrypt.hash(password,10)
    try {
       const user = new User({
        name,
        email,
        password:hashedPasssword
       })

      await user.save()

      generateTokenAndCokies(res , user._id)

      res.status(201).json({message:"User Created sucessfully"})
        
    } catch (error) {
        console.log(error.message);
        res.status(500).json({message:error.message})
        
    }
}


 const login = async (req , res) =>{
    const { email , password} = req.body
    console.log(password,"........" );
    
    try{
        const user = await User.findOne({email})
        
        
        if(!user) res.status(404).json({message:"User not found"})
            const isMath = await bcrypt.compare(password,user.password)
        if(!isMath) res.status(404).json({message:"Password does't match"})
            res.status(200).json({message:"Login sucessfully"})
    }catch(error){
       console.log(error.message);
       res.status(500).json({message:"Internal sever error"})
       
}
}

const profile = async (req, res) => {
    try {
        const user = await User.findById(req.userId).select("-password")
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }
        res.status(200).json(req.userId)
    } catch (error) {
        res.status(500).json({ message: "Server error", error })
    }
}



module.exports = {signup , login , profile}