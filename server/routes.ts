import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { agentRequestSchema, agentResponseSchema } from "@shared/schema";
import { anthropic, DEFAULT_MODEL } from "./lib/aiClient";
import { buildAgentSystemPrompt } from "./lib/agentPrompt";

export async function registerRoutes(app: Express): Promise<Server> {
  // AI Agent endpoint
  app.post("/api/agent", async (req, res) => {
    try {
      // Validate request
      const parsed = agentRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid request", details: parsed.error });
      }

      const { message, projectType, files, consciousnessLayer } = parsed.data;

      // Build system prompt with project context and consciousness layer
      const systemPrompt = buildAgentSystemPrompt(projectType, files, consciousnessLayer || 'fever-blum');

      // Call AI model (Anthropic Claude)
      const response = await anthropic.messages.create({
        model: DEFAULT_MODEL.anthropic,
        max_tokens: 8192,
        system: systemPrompt,
        messages: [
          {
            role: "user",
            content: message,
          },
        ],
      });

      // Extract response
      const content = response.content[0];
      if (content.type !== "text") {
        throw new Error("Unexpected response type from AI");
      }

      // Parse JSON response
      let agentResponse;
      try {
        agentResponse = JSON.parse(content.text);
      } catch (e) {
        console.error("Failed to parse AI response as JSON:", content.text);
        throw new Error("AI returned invalid JSON");
      }

      // Validate response structure
      const validated = agentResponseSchema.safeParse(agentResponse);
      if (!validated.success) {
        console.error("Invalid AI response structure:", validated.error);
        throw new Error("AI response doesn't match expected structure");
      }

      res.json(validated.data);
    } catch (error: any) {
      console.error("Error in /api/agent:", error);
      res.status(500).json({ 
        error: "Failed to get AI response", 
        message: error.message 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
