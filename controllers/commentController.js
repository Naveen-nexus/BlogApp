// import model
const post  = require("../models/postModel");
const Comment = require("../models/commentModel");

//bussiness logic 

exports.createComment = async (req , res) => {
    try{
        //fetch the datya from the request body
        const {post, user, body} = req.body;

        //create a comment object
        const comment = new Comment({
            post, user, body
        });
        //save the comment to the database
        const savedComment = await comment.save();
    }
    catch(err){

    }
}