import express from "express";
import User from "../models/User";
import bcrypt from 'bcrypt';

const router = express.Router();

router.post('/users', async (req, res) => {
    const { name, email, password, role } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    await User.create({ name, email, password: hashed, role });
    res.json({ success: true });
});

export default router;