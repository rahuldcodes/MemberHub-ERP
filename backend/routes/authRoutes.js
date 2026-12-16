import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import verifyToken from './authMiddleware.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'memberhub_super_secret_key_123';

// 1️⃣ SECURE SIGNUP ROUTE
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        console.log("📥 Signup Request Aayi:", { name, email });

        const pool = req.app.locals.pool;

        // Check karo ki user pehle se exist toh nahi karta
        const userExists = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (userExists.rows.length > 0) {
            return res.status(400).json({ message: "Yeh email pehle se registered hai bhai!" });
        }

        // 🔥 Password ko Hash (Encrypt) karna
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Database mein hashed password insert karna
        const result = await pool.query(
            'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
            [name, email, hashedPassword]
        );

        console.log("✅ Encrypted User created in DB:", result.rows[0]);
        res.status(201).json({ message: "🎉 Secure Account successfully ban gaya hai!", user: result.rows[0] });

    } catch (err) {
        console.error("====== 🚨 SIGNUP ERROR REAL DETAIL 🚨 ======");
        console.error(err.message);
        console.error("===========================================");
        res.status(500).json({ message: "Server mein kuch gadbad hui!", error: err.message });
    }
});

// 2️⃣ SECURE LOGIN ROUTE
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log("📥 Login Attempt:", email);

        const pool = req.app.locals.pool;

        // DB se user nikaalna
        const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        if (result.rows.length === 0) {
            return res.status(400).json({ message: "Email galat hai ya account nahi bana!" });
        }

        const user = result.rows[0];

        // 🔥 Password Match Check (Encrypted vs Plain Text)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Password galat hai bhai!" });
        }

        // 🔑 JWT Token Generate karna (Yeh token user ko login rakhega)
        const token = jwt.sign(
            { id: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: '1d' } // Token 1 din tak valid rahega
        );

        console.log("🔐 Login Successful, Token Generated!");
        res.status(200).json({ 
            message: "🎉 Login safal raha! Welcome back!", 
            token: token,
            user: { id: user.id, name: user.name, email: user.email } 
        });

    } catch (err) {
        console.error("====== 🚨 LOGIN ERROR REAL DETAIL 🚨 ======");
        console.error(err.message);
        console.error("===========================================");
        res.status(500).json({ message: "Login mein server error!", error: err.message });
    }
});

// 3️⃣ PROTECTED DASHBOARD ROUTE (Sirf valid token wale hi andar aayenge)
router.get('/dashboard', verifyToken, (req, res) => {
    res.status(200).json({ 
        message: "🎉 Welcome to MemberHub Premium Dashboard!", 
        secretData: "Yeh data sirf unhe dikhta hai jo logged in hain! 🤫",
        user: req.user // Isme logged-in user ki id aur email dikhegi
    });
});
export default router;
