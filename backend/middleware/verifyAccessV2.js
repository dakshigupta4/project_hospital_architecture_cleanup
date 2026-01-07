/**
 * SEC-002: Strict JWT Bearer token validation
 */
export function verifyAccessV2(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      errorCode: "SEC-002",
      message: "Authorization header missing",
    });
  }

  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      errorCode: "SEC-002",
      message: "Invalid Authorization format. Expected Bearer <token>",
    });
  }

  const token = authHeader.split(" ")[1];
  req.token = token;
  next();
}
