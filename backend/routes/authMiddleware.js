import jwt from 'jsonwebtoken';


const JWT_SECRET = process.env.JWT_SECRET || 'memberhub_super_secret_key_123';

const verifyToken = (req, res, next) => {
    // 1. Request ke headers se Token nikaalna
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // "Bearer <token>" mein se sirf token lena

    // 2. Agar token nahi bheja user ne
    if (!token) {
        return res.status(401).json({ message: "Access Denied! Bhai pehle login karke token lao." });
    }

    try {
        // 3. Token ko check karna ki asli hai ya nakli
        const verified = jwt.verify(token, JWT_SECRET);
        req.user = verified; // User ki id aur email request object mein daal dena taaki aage kaam aaye
        
        next(); // Token sahi hai! Guard ne check kar liya, ab agle step (route) par jaane do.
    } catch (err) {
        res.status(403).json({ message: "Invalid Token! Yeh token nakli ya expired hai." });
    }
};

export default verifyToken;
