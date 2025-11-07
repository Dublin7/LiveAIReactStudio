// AI Client setup using Replit AI Integrations
// Supports Anthropic, OpenAI, and Gemini models
import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";
import { GoogleGenAI } from "@google/genai";

// Anthropic client (Claude) - Best for coding tasks
export const anthropic = new Anthropic({
  apiKey: process.env.AI_INTEGRATIONS_ANTHROPIC_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_ANTHROPIC_BASE_URL,
});

// OpenAI client (GPT) - General purpose
export const openai = new OpenAI({
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY
});

// Gemini client (Google) - Image generation and media processing
export const gemini = new GoogleGenAI({
  apiKey: process.env.AI_INTEGRATIONS_GEMINI_API_KEY,
  httpOptions: {
    apiVersion: "",
    baseUrl: process.env.AI_INTEGRATIONS_GEMINI_BASE_URL,
  },
});

// Default model selection
export const DEFAULT_MODEL = {
  anthropic: "claude-sonnet-4-5", // Balanced performance for coding
  openai: "gpt-5", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
  gemini: "gemini-2.5-flash", // Fast for general tasks
};

export type AIProvider = 'anthropic' | 'openai' | 'gemini';
