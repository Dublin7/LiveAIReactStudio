// AI Client setup using Replit AI Integrations
// Supports Anthropic, OpenAI, and Gemini models
import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";
import { GoogleGenAI } from "@google/genai";

// Lazy-loaded clients (initialized only when accessed)
let _anthropic: Anthropic | null = null;
let _openai: OpenAI | null = null;
let _gemini: GoogleGenAI | null = null;

// Anthropic client (Claude) - Best for coding tasks
export function getAnthropicClient(): Anthropic {
  if (!_anthropic) {
    const apiKey = process.env.AI_INTEGRATIONS_ANTHROPIC_API_KEY;
    const baseURL = process.env.AI_INTEGRATIONS_ANTHROPIC_BASE_URL;
    
    if (!apiKey || !baseURL) {
      throw new Error('Anthropic AI integration not configured. Please set up the integration first.');
    }
    
    _anthropic = new Anthropic({
      apiKey,
      baseURL,
    });
  }
  return _anthropic;
}

// OpenAI client (GPT) - General purpose
export function getOpenAIClient(): OpenAI {
  if (!_openai) {
    const apiKey = process.env.AI_INTEGRATIONS_OPENAI_API_KEY;
    const baseURL = process.env.AI_INTEGRATIONS_OPENAI_BASE_URL;
    
    if (!apiKey || !baseURL) {
      throw new Error('OpenAI AI integration not configured. Please set up the integration first.');
    }
    
    _openai = new OpenAI({
      baseURL,
      apiKey
    });
  }
  return _openai;
}

// Gemini client (Google) - Image generation and media processing
export function getGeminiClient(): GoogleGenAI {
  if (!_gemini) {
    const apiKey = process.env.AI_INTEGRATIONS_GEMINI_API_KEY;
    const baseURL = process.env.AI_INTEGRATIONS_GEMINI_BASE_URL;
    
    if (!apiKey || !baseURL) {
      throw new Error('Gemini AI integration not configured. Please set up the integration first.');
    }
    
    _gemini = new GoogleGenAI({
      apiKey,
      httpOptions: {
        apiVersion: "",
        baseUrl: baseURL,
      },
    });
  }
  return _gemini;
}

// For backwards compatibility
export const anthropic = { get messages() { return getAnthropicClient().messages; } };
export const openai = { get chat() { return getOpenAIClient().chat; } };
export const gemini = { get models() { return getGeminiClient().models; } };

// Default model selection
export const DEFAULT_MODEL = {
  anthropic: "claude-sonnet-4-5", // Balanced performance for coding
  openai: "gpt-5", // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
  gemini: "gemini-2.5-flash", // Fast for general tasks
};

export type AIProvider = 'anthropic' | 'openai' | 'gemini';
