export function validateProductRequest(req, res, next) {
  const { name, quantity } = req.body;
  const errors = [];

  if (typeof name !== "string" || name.trim().length === 0) {
    errors.push("Le nom est obligatoire.");
  } else {
    const length = name.trim().length;
    if (length < 3 || length > 40) {
      errors.push("Le nom doit contenir entre 3 et 40 caractères.");
    }
  }

  if (quantity === undefined || quantity === null) {
    errors.push("La quantité est obligatoire.");
  } else if (!Number.isInteger(quantity)) {
    errors.push("La quantité doit être un entier.");
  } else if (quantity < 0) {
    errors.push("La quantité doit être supérieure ou égale à 0.");
  }

  if (errors.length > 0) {
    return res.status(422).json({ errors });
  }

  next();
}
