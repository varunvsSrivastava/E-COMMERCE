const jwt = require("jsonwebtoken");
const userModel = require("../models/user");

const getJwtSecret = () => {
    if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
    if (process.env.NODE_ENV !== 'production') {
        console.warn('Warning: JWT_SECRET is not set. Using temporary dev secret for verification.');
        return 'dev-temporary-secret';
    }
    return null;
}

const verifySeller = async (req, res, next) => {
    try {
        const authHeader = req.headers['authorization'] || req.headers['Authorization'];
        if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
            return res.status(401).send({ success: false, message: 'Seller Auth failed: token missing' });
        }

        const token = authHeader.split(' ')[1];
        if (!token || token === 'null' || token === 'undefined') {
            return res.status(401).send({ success: false, message: 'Seller Auth failed: invalid token' });
        }

        const jwtSecret = getJwtSecret();
        if (!jwtSecret) {
            console.error('JWT verification failed: JWT_SECRET is not configured');
            return res.status(500).send({ success: false, message: 'Server misconfiguration: JWT secret not set' });
        }

        let decoded;
        try {
            decoded = jwt.verify(token, jwtSecret);
        } catch (err) {
            console.log('JWT verify error:', err.message);
            return res.status(401).send({ success: false, message: 'Seller Auth failed: invalid token' });
        }

        req.body.userId = decoded._id;
        const user = await userModel.findById(decoded._id);
        if (!user || user.role !== 'seller') {
            return res.status(403).send({ success: false, message: 'Not a seller. Seller Auth failed' });
        }
        next();
    }
    catch (error) {
        console.log(error);
        res.status(401).send({ success: false, message: 'seller Auth failed' })
    }
}

module.exports = verifySeller