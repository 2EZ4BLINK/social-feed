export const validatePost = (req, res, next) => {
  const { user_id, content } = req.body;

  const trimmedContent = content?.trim();

  if (!user_id || !trimmedContent) {
    return res.status(400).json({
      message: "User ID and content are required.",
    });
  }

  req.body.content = trimmedContent;

  next();
};
