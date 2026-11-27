const express = require("express");
const app = express();

// Middleware to parse incoming JSON payloads
app.use(express.json());

// In-memory storage
let posts = [
  { id: 1, title: "Hello World", content: "First post on mini-twitter!" }
];
let nextId = 2;

// 1. GET /posts - Retrieve all posts
app.get("/posts", (req, res) => {
  res.status(200).json(posts);
});

// 2. GET /posts/:id - Retrieve a single post by ID
app.get("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  res.status(200).json(post);
});

// 3. POST /posts - Create a new post
app.post("/posts", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: "Title and content are required" });
  }

  const newPost = {
    id: nextId++,
    title,
    content
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

// 4. PUT /posts/:id - Update an existing post
app.put("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }

  const { title, content } = req.body;
  if (title !== undefined) post.title = title;
  if (content !== undefined) post.content = content;

  res.status(200).json(post);
});

// 5. DELETE /posts/:id - Delete a post by ID
app.delete("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = posts.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Post not found" });
  }

  const deletedPost = posts.splice(index, 1)[0];
  res.status(200).json({ message: "Post deleted", post: deletedPost });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});