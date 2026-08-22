export const validatePostUpdate = (req, res, next) => {
  const { content } = req.body;

  if (typeof content !== "string") {
    return res.status(400).json({
      message: "Content must be a string.",
    });
  }

  const trimmedContent = content.trim();

  if (!trimmedContent) {
    return res.status(400).json({
      message: "Content is required.",
    });
  }

  req.body.content = trimmedContent;

  next();
};
