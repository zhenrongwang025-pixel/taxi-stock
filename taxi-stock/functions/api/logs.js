export async function onRequestGet({ env }) {
  const { results } = await env["taxi-stock9"].prepare("SELECT * FROM log ORDER BY ts DESC LIMIT 200").all();
  return Response.json({ ok: true, logs: results });
}
