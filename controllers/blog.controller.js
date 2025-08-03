const Blog = require("../models/blog.model");

exports.createBlog = async (req, res) => {
  const blog = await Blog.create(req.body);
  res.status(201).json(blog);
};

exports.getBlogs = async (req, res) => {
  const { search, sortBy, tag } = req.query;
  let query = {};
  if (search) query.title = { $regex: search, $options: "i" };
  if (tag) query.tags = tag;

  let blogs = Blog.find(query);
  if (sortBy) blogs = blogs.sort({ createdAt: sortBy === "asc" ? 1 : -1 });

  res.json(await blogs);
};

exports.getBlogById = async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) return res.status(404).json({ error: "Not found" });
  res.json(blog);
};

exports.updateBlog = async (req, res) => {
  const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(blog);
};

exports.deleteBlog = async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.status(204).end();
};
