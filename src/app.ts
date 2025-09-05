import express from "express";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import hpp from "hpp";
import expressWinston from "express-winston";
import logger from "./utils/logger";

import routes from "./routes";
import { apiRateLimiter } from "./middlewares/rateLimit.middleware";
import errorHandler from "./middlewares/error.middleware";
import notFound from "./middlewares/notFound.middleware";

const app = express();

app.use(helmet());
app.use(cors());
app.use(hpp());
app.use(compression());
app.use(express.json({ limit: "1mb" }));

app.use(
  expressWinston.logger({
    winstonInstance: logger,
    meta: true,
    msg: "HTTP {{req.method}} {{req.url}} {{res.statusCode}} {{res.responseTime}}ms",
    colorize: true,
  })
);

app.use("/api", apiRateLimiter, routes);

app.use(
  expressWinston.errorLogger({
    winstonInstance: logger,
  })
);

app.use(notFound);
app.use(errorHandler);

export default app;
