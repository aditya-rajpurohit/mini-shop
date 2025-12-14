// extremely simple logger

const logger = {
    info: (msg, meta) => {
      console.log("[INFO]", msg, meta || "");
    },
    error: (msg, meta) => {
      console.error("[ERROR]", msg, meta || "");
    }
  };
  
  module.exports = { logger };
  