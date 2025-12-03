const post  = require("../models/postModel"); // iski need hai

exports.createComment = async (req , res) => {
    try{
        const {title, body} = req.body;
        const post = new post({
            title, body
        });
        const savedPost = await post.save();

        res.json({
            post: savedPost
        });
    }
    catch(error){ 
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        }); 
}
};

exports.getAllPosts = async (req, res) => {
    try {
        const posts = await post.find().populate('comments').exec();
        res.json({
            posts: posts
        });
    }
    catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }   
}
