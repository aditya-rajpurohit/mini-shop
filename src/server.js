const express = require("express");
const { initDb } = require("./db");
const { authMiddleware } = require("./auth");
const { ordersRouter } = require("./orders");
const { logger } = require("./logger");

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  logger.info(`Incoming request ${req.method} ${req.url}`);
  next();
});

app.use(authMiddleware);
app.use("/orders", ordersRouter);

const PORT = process.env.PORT || 3001;

initDb()
  .then(() => {
    app.listen(PORT, () => {
      logger.info(`Mini shop API listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    // TODO: better startup error handling
    console.error("Failed to init DB", err);
  });
