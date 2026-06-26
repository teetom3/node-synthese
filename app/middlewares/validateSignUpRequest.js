const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateCredentials(req, res, next) {
  const { email, password } = req.body;
  const errors = [];

  if (typeof email !== "string" || !EMAIL_REGEX.test(email)) {
    errors.push("Un email valide est obligatoire.");
  }

  if (typeof password !== "string" || password.length < 6) {
    errors.push("Le mot de passe est obligatoire (6 caractères minimum).");
  }

  if (errors.length > 0) {
    return res.status(422).json({ errors });
  }

  next();
}

export const validateSignUpRequest = validateCredentials;

export const validateLoginRequest = validateCredentials;
