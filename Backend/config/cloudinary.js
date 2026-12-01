import { v2 as cloudinary } from "cloudinary";
import { loadEnv } from "./env.js";

loadEnv();

const cloudName = process.env.CLOUD_NAME?.trim();
const apiKey = process.env.API_KEY?.trim();
const apiSecret = process.env.API_SECRET?.trim();

if (cloudName && apiKey && apiSecret) {
    cloudinary.config({
        cloud_name: cloudName,
        api_key: apiKey,
        api_secret: apiSecret,
    });
}

export default cloudinary;