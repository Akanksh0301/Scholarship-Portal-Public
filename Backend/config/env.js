import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendEnvPath = path.resolve(__dirname, "../.env");

let envLoaded = false;

/**
 * Loads environment variables from the current working directory's .env file,
 * falling back to Backend/.env when started from the repository root.
 */
export function loadEnv() {
    if (envLoaded) return;
    dotenv.config();
    if (fs.existsSync(backendEnvPath)) {
        dotenv.config({ path: backendEnvPath });
    }
    envLoaded = true;
}

const REQUIRED_ENV_VARS = [
    "DATABASE_URL",
    "CLOUD_NAME",
    "API_KEY",
    "API_SECRET",
];

/**
 * Returns lists of missing required environment variables.
 */
export function getMissingEnvVars() {
    loadEnv();
    return REQUIRED_ENV_VARS.filter((name) => !process.env[name]?.trim());
}

/**
 * Logs a clear configuration error banner when required environment variables are missing.
 */
export function logMissingEnvBanner() {
    const missing = getMissingEnvVars();
    if (missing.length === 0) return true;

    console.error(
        [
            "",
            "⚠️  Configuration Error: Missing required environment variable(s): " + missing.join(", "),
            "   Copy Backend/.env.example to Backend/.env and provide your own PostgreSQL (DATABASE_URL)",
            "   and Cloudinary (CLOUD_NAME, API_KEY, API_SECRET) credentials.",
            "   The server will start gracefully, but database and upload endpoints will fail until configured.",
            "",
        ].join("\n")
    );
    return false;
}
