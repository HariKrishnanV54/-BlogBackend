const blogs = require('../model/blogModel');

//create blog
exports.createBlogController = async (req, res) => {
    console.log("Inside create blog control");
    const { title, content } = req.body;

    const newBlog = await blogs.create({
        title,
        content
    });
    res.status(201).json({
        success: true,
        message: "Blog created successfully",
        data: newBlog
    });
};

//get all blogs
exports.getAllBlogsController = async (req, res) => {
    console.log("Inside get all blogs control");

    const allBlogs = await blogs.find();
    res.status(200).json({
        success: true,
        message: "Blogs fetched successfully",
        data: allBlogs
    });
};

//update blog
exports.updateBlogController = async (req, res) => {
    console.log("Inside update blog control");
    const { id } = req.params;
    const { title, content } = req.body;

    const updatedBlog = await blogs.findByIdAndUpdate(
        { _id: id },
        { title, content },
        { new: true }
    );
    res.status(200).json({
        success: true,
        message: "Blog updated successfully",
        data: updatedBlog
    });
};

//delete blog
exports.deleteBlogController = async (req, res) => {
    console.log("Inside delete blog control");
    const { id } = req.params;

    const deletedBlog = await blogs.findByIdAndDelete({ _id: id });
    res.status(200).json({
        success: true,
        message: "Blog deleted successfully",
        data: deletedBlog
    });
};