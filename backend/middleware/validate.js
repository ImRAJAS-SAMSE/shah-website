/**
 * Express middleware factory for Joi validation.
 * Usage: router.post("/", validate(createInquirySchema), controller)
 */
const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const messages = error.details.map((d) => d.message);
      return res.status(400).json({ error: "Validation failed", details: messages });
    }

    req.body = value; // use sanitized values
    next();
  };
};

module.exports = validate;
