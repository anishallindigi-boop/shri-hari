import mongoose from "mongoose";

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

const cache = global.mongooseCache || { conn: null, promise: null };
global.mongooseCache = cache;

export function hasMongoUri() {
  return Boolean(process.env.MONGODB_URI);
}

export async function connectMongo() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured.");
  }

  if (cache.conn) {
    return cache.conn;
  }

  cache.promise ||= mongoose.connect(process.env.MONGODB_URI, {
    dbName: process.env.MONGODB_DB || "shree_hari_hospital",
  });

  cache.conn = await cache.promise;
  return cache.conn;
}
