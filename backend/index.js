import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pg from 'pg';
import authRoutes from './routes/authRoutes.js';
import memberRoutes from './routes/memberRoutes.js';
dotenv.config();

const app = express();
app.use(cors());
const PORT = process.env.PORT || 5000;

// Body parser middleware (JSON data read karne ke liye)
app.use(express.json());

// PostgreSQL Pool Connection Setup
const { Pool } = pg;
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// 🔥 YEH NAYI LINE HAI: Pool ko app.locals mein daal diya taaki routes isko use kar sakein
app.locals.pool = pool;

// Database connectivity check aur Auto-Table Creation
async function connectDB() {
  try {
    const client = await pool.connect();
    console.log("🎉Congratulations! The connection to the Neon Cloud Database was successful! 🚀 ");

    // 🛠️ AUTOMATIC TABLE CREATION LOGIC
    await client.query(`
      CREATE TABLE IF NOT EXISTS members (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        role VARCHAR(100) NOT NULL,
        status VARCHAR(50) DEFAULT 'Active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("👥 Database mein 'members' table ekdam ready hai!");

    client.release();
  } catch (err) {
    console.error("❌ Arrey yaar, Database connection mein error aaya:", err.message);
  }
}

connectDB();

// Main Routes connection
app.use('/api/auth', authRoutes);
app.use('/api/members', memberRoutes);

app.get('/', (req, res) => {
  res.send('MemberHub Backend is Running!');
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error("💥 GLOBAL ERROR CAUGHT 💥");
    console.error(err.stack);
    res.status(500).json({ error: "Global server error!", message: err.message });
});

app.listen(PORT, () => {
  console.log(`💻 Server settings ekdam ok hain! Port: ${PORT}`);
});