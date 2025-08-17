const mongoose  = require('mongoose')
require('dotenv').config()

const connectDb = async () =>{
    try{
        await mongoose.connect()
    }catch(err){
        console.log(err);
        
    }
}

module.exports = connectDb