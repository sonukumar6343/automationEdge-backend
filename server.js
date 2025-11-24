import app from "./app.js";
import { env } from "./config/env.js";
import sequelize from "./config/database.js";

const startServer = async () => {
  try {
    // Test database connection
    await sequelize.authenticate();
    console.log("✅ Database connected successfully");

    // Sync models (in production, use migrations)
    if (env.NODE_ENV === "development") {
      await sequelize.sync({ alter: false });
      console.log("✅ Database synced");
    }

    // Start server
    const PORT = env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`🌍 Environment: ${env.NODE_ENV}`);
    });
  } catch (error) {
    console.error("❌ Unable to start server:", error);
    process.exit(1);
  }
};


startServer();
