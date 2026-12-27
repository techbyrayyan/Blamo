import mongoose from "mongoose";

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

const DEFAULT_MONGODB_URI =
  "mongodb+srv://techbyrayyan_db_user:NdjKKZajplYgM1Dq@blankslate.lxo1k6t.mongodb.net/blamo";

export async function connectDB() {
  const MONGODB_URI = process.env.MONGODB_URI || DEFAULT_MONGODB_URI;

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, {
        bufferCommands: false,
        dbName: "blamo",
      })
      .then((m) => m);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
