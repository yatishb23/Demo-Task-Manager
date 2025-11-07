const Joi = require("joi");

const createTaskSchema = Joi.object({
  title: Joi.string().min(1).max(200).required(),
  description: Joi.string().allow("").max(1000),
  completed: Joi.boolean().optional()
});

const updateTaskSchema = Joi.object({
  title: Joi.string().min(1).max(200).optional(),
  description: Joi.string().allow("").max(1000).optional(),
  completed: Joi.boolean().optional()
}).min(1); 

module.exports = { createTaskSchema, updateTaskSchema };
