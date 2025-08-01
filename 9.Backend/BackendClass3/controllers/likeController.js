const Post = require("../models/postModel");
const Like = require("../models/likeModel");

exports.likePost = async (req, res) => {
    try {
        // Fetch data from req.body
        const { post, user } = req.body;
        
        // Create a new like object
        const like = new Like({
            post, user
        });
        
        // Save the like
        const savedLike = await like.save();

        // Find the post by ID and push the new like to the likes array
        const updatedPost = await Post.findByIdAndUpdate(post, 
            { $push: { likes: savedLike._id } }, 
            { new: true }
        ).populate("likes").exec();

        // Return the updated post
        res.json({
            post: updatedPost,
        });
    } catch (error) {
        console.error(error); // Log the error for debugging
        return res.status(400).json({
            error: "Error while liking post",
        });
    }
};

exports.unlikePost = async (req, res) => {
    try {
        // Fetch data from req.body
        const { post, like } = req.body;
        
        // Find and delete the like from the Like model
        const deletedLike = await Like.findOneAndDelete({ post, _id: like });

        // Find the post and remove the like from the likes array
        const updatedPost = await Post.findByIdAndUpdate(post, 
            { $pull: { likes: deletedLike._id } }, 
            { new: true }
        ).populate("likes").exec();

        // Return the updated post
        res.json({
            post: updatedPost,
        });
    } catch (error) {
        console.error(error); // Log the error for debugging
        return res.status(400).json({
            error: "Error while unliking post",
        });
    }
};