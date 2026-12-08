// Mode dev autorisé : `npm run dev`, ou en ligne avec la clé DEV_KEY (en-tête x-dev-key).
export function isDevRequest(event) {
  const devKey = process.env.DEV_KEY;
  const keyOk = !!devKey && getHeader(event, "x-dev-key") === devKey;
  return process.env.NODE_ENV === "development" || keyOk;
}
