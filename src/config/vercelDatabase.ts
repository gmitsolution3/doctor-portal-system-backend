import mongoose from "mongoose";
import config from ".";

// ---------- global cache (serverless safe) ----------
type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  // eslint-disable-next-line no-var
  var mongoose: MongooseCache | undefined;
}

let cached: MongooseCache = global.mongoose || {
  conn: null,
  promise: null,
};

if (!global.mongoose) {
  global.mongoose = cached;
}

// ---------- unified connect ----------
async function connectDB() {
  // reuse connection if exists (Vercel warm start)
  if (cached.conn) {
    return cached.conn;
  }

  // create connection once
  if (!cached.promise) {
    cached.promise = mongoose
      .connect(config.mongoURI, config.databaseConfig)
      .then((m) => {
        console.log("Database connected");
        return m;
      })
      .catch((err) => {
        console.error("Database connection error", err);
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export default connectDB;
