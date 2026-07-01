import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        const uri =process.env.MONGO_URI;
        
        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 5000 
        });
        
        console.log('DB Connected Successfully');
    } catch (err) {
        console.error('Connection failed:', err.message);
    }
};

export default connectDB;