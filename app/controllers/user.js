import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../../app.js";

const SALT_ROUNDS = 10;

export async function signup(req, res) {
  const { email, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await prisma.user.create({
      data: { email, password: hashedPassword },
    });

    res.status(201).json({
      message: "Utilisateur créé avec succès.",
      user: { id: user.id, email: user.email, createdAt: user.createdAt },
    });
  } catch (err) {
    if (err.code === "P2002") {
      return res.status(409).json({ error: "Cet email est déjà utilisé." });
    }
    console.error(err);
    res.status(500).json({ error: "Erreur lors de la création de l'utilisateur." });
  }
}

export async function login(req, res) {
  const { email, password } = req.body;

  try {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: "Email ou mot de passe invalide." });
    }

    const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({ message: "Connexion réussie.", email: user.email, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erreur lors de la connexion." });
  }
}
