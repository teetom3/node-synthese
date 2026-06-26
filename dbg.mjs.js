import "dotenv/config";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "./app.js";

try {
  const user = await prisma.user.findUnique({ where: { email: "jean@snack-etoile.fr" } });
  console.log("user:", user);
  const ok = await bcrypt.compare("password123", user.password);
  console.log("bcrypt ok:", ok);
  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
  console.log("token:", token.slice(0, 20), "...");
} catch (e) {
  console.error("CAUGHT:", e);
} finally {
  process.exit(0);
}
