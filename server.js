import dotenv from "dotenv";
import app from "./src/app.js";
import "./src/config/db.js"; // ✅ DB connection load

dotenv.config();

const PORT = process.env.PORT || 5000;

try {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
} catch (error) {
  console.error("❌ Server failed to start:", error.message);
}
