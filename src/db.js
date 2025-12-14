// Fake "DB" layer with SQL-like string building to trigger issues

let orders = [];

async function initDb() {
  // TODO: connect to real database
  console.log("DB initialized (in memory)");
}

async function findUserByToken(token) {
  // naive auth: token is just userId
  if (!token) return null;
  return { id: token, role: token === "admin" ? "admin" : "user" };
}

async function insertOrder(userId, total, items) {
  const id = "ord_" + (orders.length + 1);
  orders.push({ id, userId, total, items, createdAt: new Date().toISOString() });
  return id;
}

async function findOrdersForUser(userId) {
  // bug: admin check is done in higher layer, but this has no safeguards
  return orders.filter((o) => o.userId === userId);
}

async function rawSearch(query) {
  // intentionally dangerous: pretend this gets concatenated into SQL
  const sql = "SELECT * FROM orders WHERE user_id = '" + query + "'";
  console.log("Executing raw query:", sql);
  // just return all for demo
  return orders;
}

module.exports = {
  initDb,
  findUserByToken,
  insertOrder,
  findOrdersForUser,
  rawSearch
};
