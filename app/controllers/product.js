import { prisma } from "../../app.js";

function withLinks(req, product) {
  const href = `${req.protocol}://${req.get("host")}/api/products/${product.id}`;
  return {
    ...product,
    _links: {
      self: { href, method: "GET" },
      update: { href, method: "PUT" },
      delete: { href, method: "DELETE" },
    },
  };
}

export async function createProduct(req, res) {
  const { name, quantity } = req.body;

  try {
    const product = await prisma.product.create({
      data: { name: name.trim(), quantity, userId: req.userId },
    });

    res.status(201).json(withLinks(req, product));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur lors de la création du produit." });
  }
}

export async function getProducts(req, res) {
  try {
    const products = await prisma.product.findMany({
      where: { userId: req.userId },
      orderBy: { id: "asc" },
    });

    res.json(products.map((product) => withLinks(req, product)));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur lors de la récupération des produits." });
  }
}

export async function updateProduct(req, res) {
  const { name, quantity } = req.body;

  try {
    const product = await prisma.product.update({
      where: { id: req.product.id },
      data: { name: name.trim(), quantity },
    });

    res.json(withLinks(req, product));
  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({ error: "Produit introuvable." });
    }
    console.error(err);
    res.status(500).json({ error: "Erreur lors de la mise à jour du produit." });
  }
}

export async function deleteProduct(req, res) {
  try {
    await prisma.product.delete({ where: { id: req.product.id } });

    res.status(204).end();
  } catch (err) {
    if (err.code === "P2025") {
      return res.status(404).json({ error: "Produit introuvable." });
    }
    console.error(err);
    res.status(500).json({ error: "Erreur lors de la suppression du produit." });
  }
}
