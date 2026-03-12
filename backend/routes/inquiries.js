const express = require("express");
const router = express.Router();
const { createInquiry } = require("../controllers/inquiryController");
const validate = require("../middleware/validate");
const { createInquirySchema } = require("../validators/schemas");

// Public — contact form submission
router.post("/", validate(createInquirySchema), createInquiry);

module.exports = router;
