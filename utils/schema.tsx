import { pgTable, serial, varchar, text, timestamp } from "drizzle-orm/pg-core";

export const AIOutput = pgTable("aiOutput", {
  id: serial("id").primaryKey(),
  formData: text("formData").notNull(),          // text = unlimited, was varchar(255) which truncated
  aiResponse: text("aiResponse"),
  templateSlug: varchar("templateSlug", { length: 255 }).notNull(),
  createdBy: varchar("createdBy", { length: 255 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
