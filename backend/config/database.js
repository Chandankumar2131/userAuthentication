const mongoose = require('mongoose');
require('dotenv').config();

exports.dbConnection =()=>{
    mongoose.connect(process.env.MONGODB_UR)
    .then(()=>{
        console.log("Database connected");
        
    }).catch(()=>{
        console.log("failed while database connection");
        
    })
}