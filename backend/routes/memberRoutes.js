import express from 'express';
import verifyToken from './authMiddleware.js';

const router = express.Router();

// 1️⃣ ADD NEW MEMBER (Naye columns ke sath)
router.post('/add', verifyToken, async (req, res) => {
    try {
        const { name, role, status, salary, date_of_joining, leaves_taken, rating } = req.body;
        const pool = req.app.locals.pool;

        if (!name || !role) {
            return res.status(400).json({ message: "Bhai name aur role daalna zaroori hai!" });
        }

        const result = await pool.query(
            `INSERT INTO members (name, role, status, salary, date_of_joining, leaves_taken, rating) 
             VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
            [
                name, 
                role, 
                status || 'Active', 
                salary || 0, 
                date_of_joining || new Date(), 
                leaves_taken || 0, 
                rating || 5.0
            ]
        );

        console.log("✅ New Enterprise Member Added:", result.rows[0]);
        res.status(201).json({ message: "🎉 Member successfully add ho gaya!", member: result.rows[0] });

    } catch (err) {
        console.error("🚨 ADD MEMBER ERROR:", err.message);
        res.status(500).json({ message: "Server mein member add karte waqt gadbad hui!", error: err.message });
    }
});

// 2️⃣ GET ALL MEMBERS
router.get('/all', verifyToken, async (req, res) => {
    try {
        const pool = req.app.locals.pool;
        const result = await pool.query('SELECT * FROM members ORDER BY id DESC');
        res.status(200).json({ count: result.rows.length, members: result.rows });
    } catch (err) {
        console.error("🚨 GET MEMBERS ERROR:", err.message);
        res.status(500).json({ message: "Members fetch karne mein dikkat hui!", error: err.message });
    }
});

// 3️⃣ DELETE MEMBER
router.delete('/delete/:id', verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const pool = req.app.locals.pool;
        const result = await pool.query('DELETE FROM members WHERE id = $1 RETURNING *', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Yeh member mila hi nahi jise delete karein!" });
        }
        res.status(200).json({ message: "🗑️ Member ko safalta-poorvak uda diya gaya!", deletedMember: result.rows[0] });
    } catch (err) {
        console.error("🚨 DELETE MEMBER ERROR:", err.message);
        res.status(500).json({ message: "Delete karne mein dikkat hui!", error: err.message });
    }
});

export default router;