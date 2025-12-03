const mongoose = require('mongoose');

require('dotenv').config();

const connectWithDB =  () => {
    mongoose.connect(process.env.DATABASE_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true,  
    })
    .then(() => console.log("db is connected successfully"))
    .catch((error)=>{
        console.log("db facing connection issue");
        console.error(error.message);
        
        process.exit(1);
    });
}

module.exports = connectWithDB;