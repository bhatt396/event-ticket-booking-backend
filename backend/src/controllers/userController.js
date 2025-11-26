import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Register user  
export const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  try {
    const user = await prisma.user.create({
      data: { name, email, password: hashed, role },
    });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};



// List all users  from db
export const getUsers = async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
};
