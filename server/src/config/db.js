import mongoose from 'mongoose';
import { env } from './env.js';

let memoryServer = null;

export async function connectDatabase() {
  mongoose.set('strictQuery', true);

  try {
    await mongoose.connect(env.mongodbUri, {
      serverSelectionTimeoutMS: 3000
    });
    console.log(`[DB] Connected to MongoDB: ${env.mongodbUri}`);
    return { mode: 'mongodb', uri: env.mongodbUri };
  } catch (err) {
    if (!env.useMemoryFallback) {
      throw err;
    }
    console.warn(`[DB] Local MongoDB unavailable (${err.message}). Starting embedded MongoDB (mongodb-memory-server)...`);
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create({
      instance: { dbName: 'smart_logistics' }
    });
    const memUri = memoryServer.getUri();
    await mongoose.connect(memUri);
    console.log(`[DB] Connected to embedded MongoDB: ${memUri}`);
    return { mode: 'memory', uri: memUri };
  }
}

export async function disconnectDatabase() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}
