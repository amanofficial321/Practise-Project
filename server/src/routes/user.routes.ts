import express from "express";
import User from "../models/User";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

const router = express.Router();

const JWT_SECRET: string = process.env.JWT_SECRET ?? "";
if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not set in environment variables");
};

router.post('/register', async (req, res) => {
    const { name, email, password, role } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    await User.create({ name, email, password: hashed, role });
    res.json({ success: true });
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !user.password || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
    res.cookie("AuthToken", token, {
        httpOnly: true,       // Protects from XSS
        secure: process.env.NODE_ENV === "production", // Ensures HTTPS
        sameSite: "strict",   // Protects from CSRF
        maxAge: 24 * 60 * 60 * 1000, // Expiry
        path: '/api' // Cookie path
    });

    res.json({
        success: true,
        user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
});

export default router;