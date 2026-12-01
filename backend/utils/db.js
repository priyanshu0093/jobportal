import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 3000 });
        console.log('mongodb connected successfully');
    } catch (error) {
        console.log('Atlas DB connection failed, connecting to local MongoDB...');
        try {
            await mongoose.connect("mongodb://127.0.0.1:27017/jobportal");
            console.log('Local mongodb connected successfully');
        } catch (err) {
            console.log('MongoDB Connection Error:', err.message);
        }
    }
}
export default connectDB;