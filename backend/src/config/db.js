const mongoose  = require('mongoose')
require('dotenv').config()


const URL = process.env.MONGODB_URL 

const connectDb = async () =>{
    try{
        await mongoose.connect(URL)
        .then(()=>console.log("Database connnected sucessfully"));
        
    }catch(err){
        console.log(err);
        
    }
}

module.exports = connectDb