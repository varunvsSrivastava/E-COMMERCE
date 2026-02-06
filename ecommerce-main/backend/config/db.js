const mongoose=require("mongoose");
const colors=require("colors");
const dotenv=require("dotenv");

dotenv.config();


const connectDB = async () => {
    try {
        const uri = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecommerce';
        if (!process.env.MONGODB_URI && !process.env.MONGO_URI) {
            console.log('Warning: MONGODB_URI not set — falling back to local MongoDB.'.bgYellow.black);
        }
        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log(`Mongodb connected ${mongoose.connection.host}`.bgGreen.white);
    } catch (error) {
        console.log(`Mongodb server issue ${error}`.bgRed.white);
    }
};

module.exports=connectDB;