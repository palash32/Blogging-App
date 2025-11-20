const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const { getAllBlogs, createBlog, getBlogById, updateBlog, deleteBlog } = require('../db/queries');

router.get('/', (req, res) => {
  try {
    const blogs = getAllBlogs.all();
    res.json(blogs);
  } catch (error) {
    console.error('Error fetching blogs:', error);
    res.status(500).json({ error: 'Failed to fetch blogs' });
  }
});

router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const blog = getBlogById.get(parseInt(id));
    
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }
    
    res.json(blog);
  } catch (error) {
    console.error('Error fetching blog:', error);
    res.status(500).json({ error: 'Failed to fetch blog' });
  }
});

router.post('/', authenticateToken, (req, res) => {
  try {
    const { title, content } = req.body;
    const userId = req.user.id;

    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    const result = createBlog.run(userId, title, content);
    const blogId = result.lastInsertRowid;

    const blog = getBlogById.get(blogId);

    res.status(201).json(blog);
  } catch (error) {
    console.error('Error creating blog:', error);
    res.status(500).json({ error: 'Failed to create blog' });
  }
});

router.put('/:id', authenticateToken, (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const userId = req.user.id;

    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    const blog = getBlogById.get(parseInt(id));
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }

    if (blog.user_id !== userId) {
      return res.status(403).json({ error: 'You can only edit your own blogs' });
    }

    const result = updateBlog.run(title, content, parseInt(id), userId);
    
    if (result.changes === 0) {
      return res.status(500).json({ error: 'Failed to update blog' });
    }

    const updatedBlog = getBlogById.get(parseInt(id));
    res.json(updatedBlog);
  } catch (error) {
    console.error('Error updating blog:', error);
    res.status(500).json({ error: 'Failed to update blog' });
  }
});

router.delete('/:id', authenticateToken, (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const blog = getBlogById.get(parseInt(id));
    if (!blog) {
      return res.status(404).json({ error: 'Blog not found' });
    }

    if (blog.user_id !== userId) {
      return res.status(403).json({ error: 'You can only delete your own blogs' });
    }

    const result = deleteBlog.run(parseInt(id), userId);
    
    if (result.changes === 0) {
      return res.status(500).json({ error: 'Failed to delete blog' });
    }

    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    console.error('Error deleting blog:', error);
    res.status(500).json({ error: 'Failed to delete blog' });
  }
});

module.exports = router;
