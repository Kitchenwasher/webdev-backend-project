import mongoose from 'mongoose';
import dns from 'dns';

export async function connectToMongoDB() {
  try {
    dns.setServers(["8.8.8.8","1.1.1.1"]);
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅✅You successfully connected to MongoDB!");
    return mongoose;
  } catch (err) {
    throw err;
  }
}