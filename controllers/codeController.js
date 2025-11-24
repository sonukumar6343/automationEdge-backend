// 

import Generation from "../models/Generation.js";
import Language from "../models/Language.js";
import User from "../models/User.js";
import geminiService from "../services/geminiService.js";

class CodeController {
  async generateCode(req, res, next) {
    try {
      const { prompt, language } = req.body;

      // 1. Find or create demo user
      const [user] = await User.findOrCreate({
        where: { username: "demo_user" },
        defaults: {
          username: "demo_user",
          email: "demo@example.com",
        },
      });

      // 2. Find language
      const languageRecord = await Language.findOne({
        where: { code: language },
      });

      if (!languageRecord) {
        return res.status(400).json({
          success: false,
          error: "Invalid language specified",
        });
      }

      // 3. Set Headers for Streaming
      // This tells the browser: "We are sending text piece by piece"
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.setHeader("Transfer-Encoding", "chunked");

      // 4. Initialize Stream from Service
      // Ensure geminiService has the 'generateCodeStream' method we discussed
      const stream = await geminiService.generateCodeStream(
        prompt,
        languageRecord.name
      );

      let accumulatedCode = ""; // We will store the full code here to save to DB later

      // 5. Iterate through the stream and send chunks to client
      for await (const chunk of stream) {
        const chunkText = chunk.text();
        accumulatedCode += chunkText; // Add to our storage
        res.write(chunkText); // Send to frontend immediately
      }

      // 6. Close the connection to the client
      res.end();

      // 7. Save to Database (After stream is done)
      // We do this silently in the background after the user has received their code
      await Generation.create({
        userId: user.id,
        languageId: languageRecord.id,
        prompt,
        code: accumulatedCode, // Save the full accumulated string
      });

    } catch (error) {
      console.error("Streaming Error:", error);
      
      // If headers are not sent yet, we can send a JSON error
      if (!res.headersSent) {
        return res.status(500).json({ success: false, error: error.message });
      }
      // If streaming already started, we just end it
      res.end();
    }
  }

  // ... (Keep getHistory and seedLanguages exactly as they were) ...
  async getHistory(req, res, next) {
    // ... your existing code ...
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const offset = (page - 1) * limit;

      const user = await User.findOne({ where: { username: "demo_user" } });

      if (!user) {
        return res.json({
          success: true,
          data: { generations: [], pagination: { currentPage: page, totalPages: 0, totalItems: 0, itemsPerPage: limit } },
        });
      }

      const { count, rows } = await Generation.findAndCountAll({
        where: { userId: user.id },
        include: [{ model: Language, as: "language", attributes: ["code", "name"] }],
        order: [["createdAt", "DESC"]],
        limit,
        offset,
      });

      const totalPages = Math.ceil(count / limit);

      res.json({
        success: true,
        data: {
          generations: rows.map((gen) => ({
            id: gen.id,
            prompt: gen.prompt,
            language: gen.language.code,
            code: gen.code,
            createdAt: gen.createdAt,
          })),
          pagination: { currentPage: page, totalPages, totalItems: count, itemsPerPage: limit },
        },
      });
    } catch (error) {
      next(error);
    }
  }

  async seedLanguages(req, res, next) {
     // ... your existing code ...
     try {
      const languages = [
        { name: "Python", code: "python", extension: ".py" },
        { name: "JavaScript", code: "javascript", extension: ".js" },
        { name: "C++", code: "cpp", extension: ".cpp" },
        { name: "Java", code: "java", extension: ".java" },
        { name: "Go", code: "go", extension: ".go" },
      ];

      await Language.bulkCreate(languages, { ignoreDuplicates: true });
      res.json({ success: true, message: "Languages seeded successfully" });
    } catch (error) {
      next(error);
    }
  }
}

export default new CodeController();