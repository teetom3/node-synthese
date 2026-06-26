import "dotenv/config";
import bcrypt from "bcrypt";
import { PrismaClient } from "../generated/prisma/client/client.ts";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const databaseUrl = new URL(process.env.DATABASE_URL);
const adapter = new PrismaMariaDb({
  host: databaseUrl.hostname,
  port: Number(databaseUrl.port || 3306),
  user: databaseUrl.username,
  password: decodeURIComponent(databaseUrl.password),
  database: databaseUrl.pathname.replace("/", ""),
});

const prisma = new PrismaClient({ adapter });

const SALT_ROUNDS = 10;

const users = [
  { id: 1, email: "jean@snack-etoile.fr", password_clair: "password123" },
  { id: 2, email: "marie@snack-soleil.fr", password_clair: "password123" },
];

const products = [
  { name: "Portion de frites", quantity: 25, userId: 1 },
  { name: "Coca-Cola", quantity: 48, userId: 1 },
  { name: "Sprite", quantity: 30, userId: 1 },
  { name: "Chips", quantity: 50, userId: 2 },
  { name: "Glace vanille", quantity: 15, userId: 2 },
  { name: "Glace fraise", quantity: 20, userId: 2 },
];

async function main() {
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  for (const user of users) {
    const password = await bcrypt.hash(user.password_clair, SALT_ROUNDS);
    await prisma.user.create({
      data: { id: user.id, email: user.email, password },
    });
  }

  await prisma.product.createMany({ data: products });

  console.log(`Seed terminé : ${users.length} utilisateurs, ${products.length} produits.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
