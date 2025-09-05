import app from "./app";
import { AppDataSource } from "./config/data-source";
import { env } from "./config/env";
import logger from "./utils/logger";

AppDataSource.initialize()
  .then(() => {
    app.listen(env.PORT, () =>
      logger.info(`API listening on port ${env.PORT}`)
    );
  })
  .catch((err) => {
    logger.error("Failed to initialize data source", err);
    process.exit(1);
  });
