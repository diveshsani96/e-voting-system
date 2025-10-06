import dotenv from "dotenv";
dotenv.config();

export const config = {
  PORT: process.env.PORT || 5000,
  MONGO_URI: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/evoting",
  JWT_SECRET: process.env.JWT_SECRET || "supersecretkey",
  EMAIL_USER: process.env.EMAIL_USER || "youremail@gmail.com",
  EMAIL_PASS: process.env.EMAIL_PASS || "yourpassword",
  CLIENT_URL: process.env.CLIENT_URL || "http://localhost:3000",
};
