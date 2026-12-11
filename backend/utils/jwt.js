// Shared JWT secret lookup. In production the secret must be configured;
// a fallback secret would let anyone forge tokens.
export function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (secret) return secret;

  if (process.env.NODE_ENV === "production") {
    throw new Error("JWT_SECRET is not set. Refusing to sign or verify tokens.");
  }

  return "dsac_dev_only_secret_change_me";
}
