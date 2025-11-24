import { GoogleGenerativeAI } from "@google/generative-ai";
import { env } from "../config/env.js";

class GeminiService {
  constructor() {
    if (!env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is not defined in env variables.");
    }


    this.genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);
    
    
    this.model = this.genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  }

  // async generateCode(prompt, language) {
  //   try {
  //     const enhancedPrompt = `Generate clean, well-documented ${language} code for the following task. Only return the code without any explanations or markdown formatting:\n\n${prompt}`;

      
  //     const result = await this.model.generateContent(enhancedPrompt);
  //     const response = await result.response;
  //     const text = response.text();

      
  //     return text.replace(/```[\w]*\n?/g, "").replace(/```/g, "").trim();

  //   } catch (error) {
      
  //     console.error("❌ Actual Gemini Error:", error);

      
  //     throw new Error(error.message || "Unknown Gemini API Error");
  //   }
  // }


  async generateCodeStream(prompt, language) {
    try {
      const enhancedPrompt = `Generate clean, well-documented ${language} code for the following task. Only return the code without any explanations or markdown formatting:\n\n${prompt}`;

      // 1. Use the STREAM method
      const result = await this.model.generateContentStream(enhancedPrompt);
      
      // 2. Return the stream object to the controller
      return result.stream;

    } catch (error) {
      console.error("Gemini Stream Error:", error);
      throw new Error("Failed to initialize stream");
    }
  }

  async validateApiKey() {
    try {
      const result = await this.model.generateContent("test");
      return true;
    } catch (error) {
      console.error("API Key Validation Error:", error.message);
      return false;
    }
  }
}

export default new GeminiService();