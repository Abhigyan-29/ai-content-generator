/** @type {import("drizzle-kit").Config} */
import 'dotenv/config'; // Add this to support standalone drizzle commands

export default {
  schema: "./utils/schema.tsx",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DRIZZLE_DB_URL!,
  }
};
