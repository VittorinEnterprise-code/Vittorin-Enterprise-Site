/** Both formats use the same server-side scope, expiry and revocation checks. */
export const ATELIER_TOKEN_PATTERN = /^(?:[a-f0-9]{64}|[A-Za-z0-9_-]{21}[AQgw])$/;

/** 128 random bits encoded as 22 URL-safe characters, with no stored plaintext. */
export function createAtelierToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}
