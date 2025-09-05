import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path:
    process.env.NODE_ENV === "test"
      ? path.resolve(".env.test")
      : path.resolve(".env"),
});

function required(name: string, value: string | undefined) {
  if (value === undefined || value === "") {
    throw new Error(`❌ Missing required env var: ${name}`);
  }
  return value;
}

export const env = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: Number(process.env.PORT || 3000),

  DB_HOST: required("DB_HOST", process.env.DB_HOST),
  DB_PORT: Number(required("DB_PORT", process.env.DB_PORT)),
  DB_USER: required("DB_USER", process.env.DB_USER),
  DB_PASS: required("DB_PASS", process.env.DB_PASS),
  DB_NAME: required("DB_NAME", process.env.DB_NAME),

  LOG_LEVEL: process.env.LOG_LEVEL || "info",
  RATE_LIMIT_WINDOW_MS: Number(
    process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000
  ),
  RATE_LIMIT_MAX: Number(process.env.RATE_LIMIT_MAX || 200),
};
