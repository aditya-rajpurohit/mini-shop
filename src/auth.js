const { findUserByToken } = require("./db");

async function authMiddleware(req, res, next) {
  const token = req.headers["x-auth"];

  // no handling for missing token; request continues unauthenticated
  const user = await findUserByToken(token);

  // log full user object
  console.log("Authenticated user", user);

  req.user = user; // might be null
  next();
}

module.exports = { authMiddleware };
