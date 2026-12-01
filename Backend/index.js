import express from "express";
import cors from "cors";
import { logMissingEnvBanner } from "./config/env.js";
import pool from "./db.js";
import documentRoutes from "./routes/document.js";
import profileRoutes from "./routes/profile.js";
import authRoutes from "./routes/auth.js";
import providerRoutes from "./routes/provider.js";
import scholarshipRoutes from "./routes/scholarship.js";
import institutionRoutes from "./routes/institution.js";

logMissingEnvBanner();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/docs", documentRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/provider", providerRoutes);
app.use("/api/scholarships", scholarshipRoutes);
app.use("/api/institution_admin", institutionRoutes);

app.get("/", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Error Middleware
app.use((err, req, res, next) => {
  console.error('❌ Global Error:', err);
  res.status(500).json({ error: 'Internal Server Error', details: err.message });
});

// Uncaught Handlers
process.on('uncaughtException', (err) => {
  console.error('❌ Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});

app.listen(3000, () => {
    console.log("🚀 Server running on port 3000");
});

// Diagnostic: Keep process alive if event loop empties
setInterval(() => {
  // Do nothing
}, 100000);

console.log('✅ Index.js reached the end');