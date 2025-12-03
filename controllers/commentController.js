// import model
const post  = require("../models/postModel"); // iski need hai 
const Comment = require("../models/commentModel"); // iski bhi need hai

//bussiness logic 

exports.createComment = async (req , res) => {
    try{  // ham chahte hai ki apna kudka ek object create kare aur use database me save kare to sabse pehle hame usko fetch karna padega jo data user ne bheja hai
        //fetch the data  from the request body
        const {post, user, body} = req.body; // request ko body me se hum post, user aur body ko fetch kar rahe hai

        //create a comment object
        const comment = new Comment({ //  yaha pe ek objecgt create ke liya Comment model ka use kar rahe hai
            post, user, body
        });
        //save the comment to the database
        const savedComment = await comment.save();

        //mai chahatu hu ki aab post wali collection me change karu

        //find the post by id and the new comment to its comments array
        const updatedPost = await post.findByIdAndUpdate(post, {$push: {comments: savedComment._id}}, {new: true});
                           populate('comments'); // populate kar rahe hai comments ko taaki hame comments ka pura data mil jaye
                           exec();// execute kar rahe hai query ko
        //send response
        res.status(201).json({
            message: "Comment created successfully",
            comment: savedComment,
            post: updatedPost
        });

    }
    catch(err){
        res.status(500).json({
            message: "Internal server error",
            error: err.message
        }); 
    }
} 