import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Set ADMIN_EMAIL to a valid email address.");
  }
  if (!password || password.length < 6) {
    throw new Error("Set ADMIN_PASSWORD to a password with at least 6 characters.");
  }

  const existingUser = await prisma.adminUser.findUnique({ where: { email } });
  if (existingUser) {
    throw new Error(`An admin account already exists for ${email}.`);
  }

  const role = await prisma.role.upsert({
    where: { name: "ADMIN" },
    update: {},
    create: { name: "ADMIN", description: "Studio administrator" },
  });

  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.adminUser.create({
    data: {
      email,
      name: "HALF SOUL Admin",
      passwordHash,
      roleId: role.id,
      isActive: true,
    },
  });

  console.log(`Created admin account for ${email}.`);
}

main()
  .catch((error) => {
    console.error("Could not create admin account:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
