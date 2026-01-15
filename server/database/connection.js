const { PrismaClient } = require("@prisma/client");
require("dotenv").config();

console.log(
  process.env.USE_LOCALHOST === "true"
    ? "Using Localhost DB"
    : "Using Server DB"
);

// Prisma always uses DATABASE_URL from .env
const prisma = new PrismaClient();

module.exports = prisma;
