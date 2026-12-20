export function validateRequest(schema, source = "body") {
  return (req, res, next) => {
    const parsed = schema.safeParse(req[source]);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        message: "Please check the submitted information.",
        errors: parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    req.validated = req.validated || {};
    req.validated[source] = parsed.data;
    return next();
  };
}
