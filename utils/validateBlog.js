const Joi = require("joi");

const blogSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  tags: Joi.array().items(Joi.string()),
  comments: Joi.array().items(
    Joi.object({
      body: Joi.string().required(),
      date: Joi.date()
    })
  )
});

module.exports = blogSchema;
