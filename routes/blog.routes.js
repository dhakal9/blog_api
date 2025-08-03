const express = require("express");
const router = express.Router();
const controller = require("../controllers/blog.controller");
const validate = require("../middlewares/validate");
const blogSchema = require("../utils/validateBlog");

router.post("/", validate(blogSchema), controller.createBlog);
router.get("/", controller.getBlogs);
router.get("/:id", controller.getBlogById);
router.put("/:id", validate(blogSchema), controller.updateBlog);
router.delete("/:id", controller.deleteBlog);

module.exports = router;
