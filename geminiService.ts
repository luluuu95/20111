import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

// Initialize the client
// NOTE: In a real production app, you might proxy this through a backend to hide the key.
// For this assignment/demo, we use the env var directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are Nova, the helpful and friendly AI assistant for TechNova Solutions, a fictional IT company.
Your goal is to assist visitors with information about our services (Software Dev, Cloud, AI) and our team.
Keep your responses concise, professional, yet warm.
If asked about technical details, you can be technical but accessible.
If asked about pricing, suggest they contact our sales team at sales@technova.example.com.
`;

export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    },
  });
};

export const sendMessageStream = async (chat: Chat, message: string) => {
  try {
    return await chat.sendMessageStream({ message });
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};