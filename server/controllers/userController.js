// controllers/userController.js
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { createToken, createRefreshToken } = require("../utils/token");

const prisma = new PrismaClient();

exports.register = async (req, res) => {
  const { email, password, isAdmin, fname, lname } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        fname,
        lname,
        isAdmin: Boolean(isAdmin === "1"),
      },
    });
    res.status(201).json({ success: true, message: "User registered successfully.", userId: newUser.userId });
  } catch (error) {
    if (error.code === 'P2002') { // Unique constraint failed
      return res.status(409).json({ error: "Email is already registered." });
    }
    console.error(error.message);
    res.status(500).json({ error: "Error registering user." });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    // Assuming token creation logic is in utils/token.js
    const token = createToken({ userId: user.userId, isAdmin: user.isAdmin });
    const refreshToken = createRefreshToken({ userId: user.userId });

    res.json({
      userId: user.userId,
      isAdmin: user.isAdmin,
      token,
      refreshToken,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "An error occurred during login." });
  }
};