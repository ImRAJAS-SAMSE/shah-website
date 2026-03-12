const mongoose = require("mongoose");

const URGENCY_LEVELS = ["Standard", "Urgent Tax Notice", "Court Summon"];

const SERVICE_CATEGORIES = [
  // Taxation Services
  "GST Registration",
  "GST Filing",
  "Income Tax Return (ITR)",
  "Tax Audit",
  "Tax Planning & Advisory",
  // Legal & Litigation
  "Tax Tribunal Representation",
  "High Court Representation",
  "Deed Drafting",
  "Contract Drafting",
  "Legal Opinion",
  // Corporate Compliance
  "Pvt Ltd Incorporation",
  "LLP Registration",
  "ROC Annual Filings",
  "Company Compliance",
  // General
  "Other",
];

const inquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Please provide a valid email address",
      ],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      match: [
        /^[+]?[\d\s()-]{10,15}$/,
        "Please provide a valid phone number",
      ],
    },
    service: {
      type: String,
      required: [true, "Service category is required"],
      enum: {
        values: SERVICE_CATEGORIES,
        message: "Invalid service category: {VALUE}",
      },
    },
    urgency: {
      type: String,
      required: [true, "Urgency level is required"],
      enum: {
        values: URGENCY_LEVELS,
        message: "Invalid urgency level: {VALUE}",
      },
      default: "Standard",
    },
    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true,
      minlength: [5, "Subject must be at least 5 characters"],
      maxlength: [200, "Subject cannot exceed 200 characters"],
    },
    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
      minlength: [20, "Message must be at least 20 characters"],
      maxlength: [2000, "Message cannot exceed 2000 characters"],
    },
    status: {
      type: String,
      enum: ["New", "In Review", "Responded", "Closed"],
      default: "New",
    },
    adminNotes: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: "",
    },
    isArchived: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Index for common admin queries: filter by urgency/status, sort by date
inquirySchema.index({ urgency: 1, status: 1, createdAt: -1 });
inquirySchema.index({ email: 1 });

module.exports = mongoose.model("Inquiry", inquirySchema);
module.exports.URGENCY_LEVELS = URGENCY_LEVELS;
module.exports.SERVICE_CATEGORIES = SERVICE_CATEGORIES;
