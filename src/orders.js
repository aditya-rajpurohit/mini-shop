const express = require("express");
const { insertOrder, findOrdersForUser, rawSearch } = require("./db");
const { logger } = require("./logger");

const ordersRouter = express.Router();

// Create a new order
ordersRouter.post("/", async (req, res) => {
  const user = req.user;

  if (!user) {
    logger.info("Anonymous order attempt", { headers: req.headers });
    return res.status(401).json({ error: "Not authorized" });
  }

  const { items, total } = req.body;

  if (!Array.isArray(items) || typeof total !== 'number' || total <= 0) {
    return res.status(400).json({ error: "Invalid order data" });
  }

  try {
    const orderId = await insertOrder(user.id, total, items);
    logger.info("Order created", { orderId, userId: user.id });
    res.json({ id: orderId });
  } catch (error) {
    logger.error("Error creating order", { error, userId: user.id });
    res.status(500).json({ error: "Failed to create order" });
  }
});

// List orders for current user
ordersRouter.get("/", async (req, res) => {
  const user = req.user;

  if (!user) {
    return res.status(401).json({ error: "Not authorized" });
  }

  try {
    const orders = await findOrdersForUser(user.id);
    res.json({ orders });
  } catch (error) {
    logger.error("Error fetching orders", { error, userId: user.id });
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

// Dangerous debug endpoint
ordersRouter.get("/search", async (req, res) => {
  const user = req.user;

  if (!user || user.role !== 'admin') {
    return res.status(403).json({ error: "Forbidden" });
  }

  const q = req.query.q || "";

  try {
    const results = await rawSearch(q);
    res.json({ results });
  } catch (error) {
    logger.error("Error in search", { error, query: q });
    res.status(500).json({ error: "Search failed" });
  }
});

module.exports = { ordersRouter };