export const validateUser = (req, res, next) => {
  const { name, email } = req.body;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const trimmedName = name?.trim();
  const trimmedEmail = email?.trim();

  req.body.name = trimmedName;
  req.body.email = trimmedEmail;

  if (!trimmedName || !trimmedEmail) {
    return res.status(400).json({
      message: "All fields are required.",
    });
  }

  if (!emailRegex.test(trimmedEmail)) {
    return res.status(400).json({
      message: "Invalid email format.",
    });
  }

  next();
};
