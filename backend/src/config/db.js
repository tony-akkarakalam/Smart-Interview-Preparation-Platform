import mongoose from 'mongoose';

export const dbState = {
  connected: false
};

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.warn('MONGODB_URI is not set. Using in-memory progress storage.');
    return;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000
    });
    dbState.connected = true;
    console.log('MongoDB connected');
  } catch (error) {
    console.warn('MongoDB connection failed. Falling back to in-memory storage.');
    console.warn(error.message);
  }
}

