const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// 1. إعداد التطبيق
const app = express();
const path = require('path');

app.use(cors());
app.use(express.json()); // لقراءة JSON من الـ body
app.use(express.static(path.join(__dirname, 'public')));

// 2. الاتصال بـ MongoDB
const MONGO_URI = 'mongodb+srv://lovelypert61_db_user:Tt89898642@cluster0.3mqnilf.mongodb.net/';

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// 3. تعريف الـ Schema و الـ Model (Mongoose Schema)
const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Model
const Post = mongoose.model('Post', postSchema);

/////////////////////////////
// 4. CRUD Endpoints
/////////////////////////////

// Create – إضافة بوست جديد
app.post('/posts', async (req, res) => {
  try {
    const { title, content } = req.body;

    const newPost = new Post({ title, content });
    const savedPost = await newPost.save();

    res.status(201).json(savedPost);
  } catch (err) {
    res.status(500).json({ message: 'Error creating post', error: err.message });
  }
});

// Read (all) – جلب كل البوستات
app.get('/posts', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching posts', error: err.message });
  }
});

// Read (one) – جلب بوست واحد بالـ ID
app.get('/posts/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json(post);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching post', error: err.message });
  }
});

// Update – تعديل بوست بالـ ID
app.put('/posts/:id', async (req, res) => {
  try {
    const { title, content } = req.body;

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true, runValidators: true }
    );

    if (!updatedPost) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json(updatedPost);
  } catch (err) {
    res.status(500).json({ message: 'Error updating post', error: err.message });
  }
});

// Delete – حذف بوست بالـ ID
app.delete('/posts/:id', async (req, res) => {
  try {
    const deletedPost = await Post.findByIdAndDelete(req.params.id);

    if (!deletedPost) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json({ message: 'Post deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting post', error: err.message });
  }
});

// 5. تشغيل السيرفر
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
