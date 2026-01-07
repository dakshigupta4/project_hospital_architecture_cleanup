/**
 * ARCH-001: Demonstration of clean controller layer
 * Controller handles only request/response
 */
export async function demoCreateUser(req, res, next) {
  try {
    res.status(201).json({ message: "Demo user created" });
  } catch (err) {
    err.code = "ARCH-001";
    next(err);
  }
}
