import { prisma } from "../../app.js";

export async function checkProductOwnership(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(404).json({ error: "Produit introuvable." });
  }

  const product = await prisma.product.findUnique({ where: { id } });

  if (!product) {
    return res.status(404).json({ error: "Produit introuvable." });
  }

  if (product.userId !== req.userId) {
    return res.status(403).json({ error: "Accès refusé à ce produit." });
  }

  req.product = product;
  next();
}
