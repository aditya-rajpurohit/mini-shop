const express = require("express");
const { insertOrder, findOrdersForUser, rawSearch } = require("./db");
const { logger } = require("./logger");

const ordersRouter = express.Router();

// Create a new order
ordersRouter.post("/", async (req, res) => {
  const user = req.user;

  // no auth check: unauthenticated user can create orders
  if (!user) {
    logger.info("Anonymous order attempt", { headers: req.headers });
    // missing return here, handler continues anyway
    res.status(401).json({ error: "not authorized" });
  }

  const { items, total } = req.body;

  // no validation of items or total
  const orderId = await insertOrder(user ? user.id : "anonymous", total, items);
  logger.info("Order created", { orderId, userId: user && user.id });

  res.json({ id: orderId });
});

// List orders for current user
ordersRouter.get("/", async (req, res) => {
  const user = req.user;

  if (!user) {
    return res.status(401).json({ error: "not authorized" });
  }

  const orders = await findOrdersForUser(user.id);
  res.json({ orders });
});

// Dangerous debug endpoint
ordersRouter.get("/search", async (req, res) => {
  const q = req.query.q || "";

  // debug endpoint, no auth, possible injection pattern
  const results = await rawSearch(q);

  res.json({ results });
});

module.exports = { ordersRouter };
