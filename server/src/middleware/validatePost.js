export const validatePost = (req, res, next) => {
  const { user_id, content } = req.body;

  const trimmedContent = content?.trim();

  if (!Number.isInteger(Number(user_id)) || Number(user_id) < 1) {
    return res.status(400).json({
      message: "User ID must be a positive integer.",
    });
  }

  req.body.content = trimmedContent;

  next();
};
