
export default function handler(req, res) {
  const pais = req.headers["x-vercel-ip-country"];

  const destinoBR = "https://redirects.orionbot.space/b/nayaravigaas";
  const destinoExterior = "https://t.me/naayaravigaas_bot";

  const destino = pais === "BR"
    ? destinoBR
    : destinoExterior;

  res.setHeader("Cache-Control", "no-store");

  return res.redirect(302, destino);
}
