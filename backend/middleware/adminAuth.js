export function requireAdminKey(req, res, next) {
  const expectedKey = process.env.ADMIN_KEY || "hillwoods2025";
  const providedKey = req.headers["x-admin-key"] || req.query.key;

  if (!providedKey || String(providedKey) !== expectedKey) {
    return res
      .status(401)
      .json({ error: "Unauthorized: Invalid or missing admin key." });
  }

  return next();
}
