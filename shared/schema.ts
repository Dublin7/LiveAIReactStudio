import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// AI Agent Types
export type ProjectType = 'react' | 'html';
export type AgentDirection = 'A' | 'B' | 'C';
export type ConsciousnessLayer = 
  | 'input-gatekeeper'
  | 'fever-blum'
  | 'mistr-mintr'
  | 'ghost-termux'
  | 'beatbuddy'
  | 'eidolon-thoughts'
  | 'sleepchain-528'
  | 'evp-listener'
  | 'cryptohub'
  | 'memory-stone'
  | 'outer-oracle'
  | 'echo-weaver';

export const agentRequestSchema = z.object({
  message: z.string().min(1),
  projectType: z.enum(['react', 'html']),
  consciousnessLayer: z.enum([
    'input-gatekeeper',
    'fever-blum',
    'mistr-mintr',
    'ghost-termux',
    'beatbuddy',
    'eidolon-thoughts',
    'sleepchain-528',
    'evp-listener',
    'cryptohub',
    'memory-stone',
    'outer-oracle',
    'echo-weaver'
  ]).optional().default('fever-blum'),
  files: z.array(z.object({
    path: z.string(),
    content: z.string(),
  })),
});

export type AgentRequest = z.infer<typeof agentRequestSchema>;

export const directionProposalSchema = z.object({
  description: z.string(),
  reasoning: z.string(),
  fileChanges: z.record(z.string()), // path -> content
});

export const agentResponseSchema = z.object({
  message: z.string(),
  directions: z.object({
    A: directionProposalSchema,
    B: directionProposalSchema,
    C: directionProposalSchema,
  }),
});

export type AgentResponse = z.infer<typeof agentResponseSchema>;
