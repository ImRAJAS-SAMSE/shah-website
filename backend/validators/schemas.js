const Joi = require("joi");
const { URGENCY_LEVELS, SERVICE_CATEGORIES } = require("../models/Inquiry");

// ─── Inquiry (Contact Form) ─────────────────
const createInquirySchema = Joi.object({
  fullName: Joi.string().trim().min(2).max(100).required().messages({
    "string.min": "Name must be at least 2 characters",
    "string.max": "Name cannot exceed 100 characters",
    "any.required": "Full name is required",
  }),
  email: Joi.string().trim().lowercase().email().required().messages({
    "string.email": "Please provide a valid email address",
    "any.required": "Email is required",
  }),
  phone: Joi.string()
    .trim()
    .pattern(/^[+]?[\d\s()-]{10,15}$/)
    .required()
    .messages({
      "string.pattern.base": "Please provide a valid phone number",
      "any.required": "Phone number is required",
    }),
  service: Joi.string()
    .valid(...SERVICE_CATEGORIES)
    .required()
    .messages({
      "any.only": "Invalid service category",
      "any.required": "Service category is required",
    }),
  urgency: Joi.string()
    .valid(...URGENCY_LEVELS)
    .default("Standard")
    .messages({
      "any.only": "Invalid urgency level",
    }),
  subject: Joi.string().trim().min(5).max(200).required().messages({
    "string.min": "Subject must be at least 5 characters",
    "string.max": "Subject cannot exceed 200 characters",
    "any.required": "Subject is required",
  }),
  message: Joi.string().trim().min(20).max(2000).required().messages({
    "string.min": "Message must be at least 20 characters",
    "string.max": "Message cannot exceed 2000 characters",
    "any.required": "Message is required",
  }),
});

module.exports = { createInquirySchema };
