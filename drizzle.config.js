/** @type {import("drizzle-kit").config} */

export default {
     schema: "./utils/schema.tsx",
  dialect: "postgresql",
 
  dbCredentials:{
    url:'postgresql://neondb_owner:npg_SGED8e5diLaQ@ep-delicate-pond-adhfslit-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  }
};
