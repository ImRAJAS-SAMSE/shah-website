const Inquiry = require("../models/Inquiry");

/**
 * POST /api/inquiries
 * Public — submit a new inquiry from the contact form.
 */
const createInquiry = async (req, res, next) => {
  try {
    const inquiry = await Inquiry.create(req.body);
    res.status(201).json({
      message: "Your inquiry has been submitted successfully. We will contact you shortly.",
      inquiry: {
        id: inquiry._id,
        fullName: inquiry.fullName,
        urgency: inquiry.urgency,
        createdAt: inquiry.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { createInquiry };
