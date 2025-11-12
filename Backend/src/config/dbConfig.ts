import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async (): Promise<void> => {
  try {
    const uri: string | undefined = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MongoDB URI is not defined in environment variables.");
    }

    await mongoose.connect(uri);
    console.log('MongoDB connected successfully');
  } catch (err: unknown) {
    console.error('MongoDB Connection Error:', err);
    process.exit(1);
  }
};

export default connectDB;