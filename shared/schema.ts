import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const scanResults = pgTable("scan_results", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  originalUrl: text("original_url").notNull(),
  extractedSn: text("extracted_sn").notNull(),
  convertedResult: text("converted_result").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const insertScanResultSchema = createInsertSchema(scanResults).omit({
  id: true,
  timestamp: true,
});

export type InsertScanResult = z.infer<typeof insertScanResultSchema>;
export type ScanResult = typeof scanResults.$inferSelect;
