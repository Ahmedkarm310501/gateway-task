import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "./env";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: env.DB_HOST,
  port: env.DB_PORT,
  username: env.DB_USER,
  password: env.DB_PASS,
  database: env.DB_NAME,
  synchronize: false,
  logging: env.NODE_ENV !== "test",
  logger: "file",
  entities: [__dirname + "/../entities/*.{ts,js}"],
  migrations:
    env.NODE_ENV === "production"
      ? [__dirname + "/../../migrations/*.js"]
      : [__dirname + "/../migrations/*.{ts,js}"],
});
