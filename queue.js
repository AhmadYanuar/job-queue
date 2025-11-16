import { createClient } from "redis";

export const redis = createClient({
  socket: {
    host: 'localhost',
    port: 6380
  }
});

redis.on("error", (err) => console.log("Redis Client Error", err));

await redis.connect();
