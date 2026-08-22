export const validatePostUpdate = (req, res, next) => {
  const { user_id, content } = req.body;

  if (!Number.isInteger(Number(user_id)) || Number(user_id) < 1) {
    return res.status(400).json({
      message: "User ID must be a positive integer.",
    });
  }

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

  req.body.user_id = Number(user_id);
  req.body.content = trimmedContent;

  next();
};
