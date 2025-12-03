// import the mongoose
const mongoose = require("mongoose");

//route handler
const postSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
    },
    body:{
        type: String,
        required: true,
    },
    likes:[{  // arrays hai isme multiple likes store kare hai 
        type: mongoose.Schema.Types.ObjectId,
        ref: "Like", //reference to like model
    }],
    comments:[{  // same as likes but for comments
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comment", //reference to comment model
    }]
})


//export the model
module.exports = mongoose.model("Post", postSchema);