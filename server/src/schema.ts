import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

// One row per piece of learner state: lesson completions, quiz best scores,
// DIY-vs-sub decisions, field notes, GC checklist ticks, budget inputs.
// Keys are namespaced by the client (e.g. "lesson:foundation-pour").
export const progress = sqliteTable("progress", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});
