import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client'; // Import PrismaClient properly

const prisma = new PrismaClient(); // Instantiate PrismaClient

// Create a new user
export const createUser = async (req, res) => {
  const { username, email, phoneNumber, password, role } = req.body;

  try {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash the password using bcrypt
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the new user
    const newUser = await prisma.user.create({
      data: {
        username,
        email,
        phoneNumber,
        password: hashedPassword,
        role: role || 'customer', // Default to 'customer' if no role is provided
      },
    });

    // Generate a JWT token
    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email },
      process.env.JWT_SECRET, // Make sure to set a JWT secret in your environment
      { expiresIn: '1h' }
    );

    return res.status(201).json({ success: true, data: newUser  });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const loginUser = async (req, res) => {
  console.log("Request body:", req.body); // Debugging

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Email and password are required." });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign({ userId: user.id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    return res.status(200).json({ success: true, user, token });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: error.message });
  }
};


export const getUser = async (req,res) => {
  try{
    const users = await prisma.user.findMany();
    res.status(200).json(users);
  }
  catch(error) {
    console.error('Error fetching users:', error);
    res.status(500).json({message: 'Failed to fetch users'});
  }
};

// Get a user by ID
export const getUserById = async (req, res) => {
  const { id } = req.params;

  try {
    // Find the user by ID
    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) },
    });

    // If user is not found, return a 404 error
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Return the user data
    return res.status(200).json({ success: true, data: user });
  } catch (error) {
    console.error('Error fetching user:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Update a user by ID
export const updateUser = async (req, res) => {
  const { id } = req.params;
  const { username, email, phoneNumber, role } = req.body;

  try {
    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existingUser) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Update user details
    const updatedUser = await prisma.user.update({
      where: { id: parseInt(id) },
      data: {
        username: username || existingUser.username,
        email: email || existingUser.email,
        phoneNumber: phoneNumber || existingUser.phoneNumber,
        role: role || existingUser.role,
      },
    });

    return res.status(200).json({ success: true, message: 'User updated successfully', data: updatedUser });
  } catch (error) {
    console.error('Error updating user:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};



    // Delete a user by ID
export const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existingUser) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Delete the user
    await prisma.user.delete({
      where: { id: parseInt(id) },
    });

    return res.status(200).json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

