import pool from "../pool.js";
import logger from "../../utils/logger.js";

const listenForNotifications = async (handleInterruption) => {
  try {
    const client = await pool.connect();
    await client.query("LISTEN reservations_change");

    client.on("notification", (msg) => {
      handleInterruption();
      logger.info("Received notification:", msg.payload);
    });
  } catch (error) {
    logger.error("Error setting up notification listener:", error);
  }
};

export default listenForNotifications;
