const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const hashPassword = async (password) => {
    try {
        return await bcrypt.hash(password, 10);
    }
    catch (error) {
        console.log(error);
    }
}

const comparePassword = async (password, hashedPassword) => {
    try {
        return await bcrypt.compare(password, hashedPassword);

    }
    catch (error) {
        console.log(error);
    }
}

const generateToken = async (userId) => {
    try {
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            if (process.env.NODE_ENV !== 'production') {
                console.warn('Warning: JWT_SECRET is not set. Using temporary dev secret — set JWT_SECRET in .env for production.');
                return jwt.sign({ _id: userId }, 'dev-temporary-secret', { expiresIn: '2h' });
            }
            throw new Error('JWT_SECRET is not defined');
        }
        return jwt.sign({ _id: userId }, secret, { expiresIn: '2h' });
    }
    catch (error) {
        console.log(error);
        throw error;
    }
}

module.exports = {
    hashPassword,
    comparePassword,
    generateToken
}