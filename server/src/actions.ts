import { defineAction, z, type ActionsModule } from "@hatch/space-sdk";
import { eq } from "drizzle-orm";
import * as schema from "./schema";

const stateResponse = z.object({
  items: z.record(z.string(), z.string()),
});

export const Actions = {
  getState: defineAction({
    description:
      "Returns all saved learner progress (lesson completions, quiz scores, decisions, notes, checklist ticks) as a key/value map.",
    request: z.object({}),
    response: stateResponse,
    async handler(ctx): Promise<z.infer<typeof stateResponse>> {
      const db = ctx.db<typeof schema>();
      const rows = await db.select().from(schema.progress);
      const items: Record<string, string> = {};
      for (const row of rows) items[row.key] = row.value;
      return { items };
    },
  }),

  setItem: defineAction({
    description: "Saves one piece of learner progress under its key, replacing any previous value.",
    request: z.object({
      key: z.string().trim().min(1).max(160),
      value: z.string().max(6000),
    }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      await db
        .insert(schema.progress)
        .values({ key: args.key, value: args.value, updatedAt: new Date() })
        .onConflictDoUpdate({
          target: schema.progress.key,
          set: { value: args.value, updatedAt: new Date() },
        });
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  deleteItem: defineAction({
    description: "Clears one piece of learner progress (for example un-checking a lesson).",
    request: z.object({ key: z.string().trim().min(1).max(160) }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      await db.delete(schema.progress).where(eq(schema.progress.key, args.key));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  resetAll: defineAction({
    description: "Erases all saved learner progress so the course starts over from zero.",
    request: z.object({}),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx) {
      const db = ctx.db<typeof schema>();
      await db.delete(schema.progress);
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),
} satisfies ActionsModule;
