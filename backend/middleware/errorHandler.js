import { v4 as uuid } from "uuid";

/**
 * ERR-001: Centralized error handler
 */
export function errorHandler(err, req, res, next) {
  const correlationId = uuid();

  res.status(err.status || 500).json({
    errorCode: err.code || "ERR-001",
    message: err.publicMessage || "Internal server error",
    correlationId,
  });
}
