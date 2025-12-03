  //import model
const Like = require("../models/likeModel"); 
const Post = require("../models/postModel");

//like a post   

exports.likePost = async (req , res) => {
    try{
        const {post, user} = req.body;
        const like = new Like({
            post, user
        });
        const savedLike = await like.save();

        //update the post's likes array
        const updatedPost = await Post.findByIdAndUpdate(post, {$push: {likes: savedLike._id}}, {new: true});

        res.status(201).json({
            message: "Post liked successfully",
            like: savedLike,    
            post: updatedPost
        });
    }
    catch(error){
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
}

//unlike a post
exports.unlikePost = async (req , res) => {
    try{
        const {post, like} = req.body;
        //find and delete the like collection me se
        const deletedLike = await Like.findOneAndDelete({post: post, _id: like});

        //update the post's likes array
        const updatedPost = await Post.findByIdAndUpdate(post, {$pull: {likes: deletedLike._id}}, {new: true});

        res.status(200).json({
            message: "Post unliked successfully",
            like: deletedLike,
            post: updatedPost
        });
    }
    catch(error){
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
}