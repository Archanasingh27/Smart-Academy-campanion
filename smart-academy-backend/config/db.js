import mongoose from "mongoose";

const connectdb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error('✗ MongoDB connection failed:', err.message);
    return false;
  }
};

export default connectdb;