export const validateUser = (req, res, next) => {
  const { name, email, password } = req.body;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return res.status(400).json({
      message: "Name, email, and password must be strings.",
    });
  }

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();

  if (!trimmedName || !trimmedEmail || !password) {
    return res.status(400).json({
      message: "All fields are required.",
    });
  }

  if (!emailRegex.test(trimmedEmail)) {
    return res.status(400).json({
      message: "Invalid email format.",
    });
  }

  if (password.length < 8) {
    return res.status(400).json({
      message: "Password must be at least 8 characters.",
    });
  }

  req.body.name = trimmedName;
  req.body.email = trimmedEmail;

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
    if (typeof name !== "string") {
      return res.status(400).json({
        message: "Name must be a string.",
      });
    }

    const trimmedName = name.trim();

    if (!trimmedName) {
      return res.status(400).json({
        message: "Name cannot be empty.",
      });
    }

    req.body.name = trimmedName;
  }

  if (email !== undefined) {
    if (typeof email !== "string") {
      return res.status(400).json({
        message: "Email must be a string.",
      });
    }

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
