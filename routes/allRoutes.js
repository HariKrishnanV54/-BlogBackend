const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blogController');

router.post('/blogs', blogController.createBlogController);
router.get('/blogs', blogController.getAllBlogsController);
router.put('/blogs/:id', blogController.updateBlogController);
router.delete('/blogs/:id', blogController.deleteBlogController);

module.exports = router;