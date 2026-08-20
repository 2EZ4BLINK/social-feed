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

export const validateUserUpdate = (req, res, next) => {
  const { name, email } = req.body;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name === undefined && email === undefined) {
    return res.status(400).json({
      message: "Provide at least one field to update.",
    });
  }

  if (name !== undefined) {
    const trimmedName = name.trim();

    if (!trimmedName) {
      return res.status(400).json({
        message: "Name cannot be empty.",
      });
    }

    req.body.name = trimmedName;
  }

  if (email !== undefined) {
    const trimmedEmail = email.trim();

    if (!emailRegex.test(trimmedEmail)) {
      return res.status(400).json({
        message: "Invalid email format.",
      });
    }

    req.body.email = trimmedEmail;
  }

  next();
};
