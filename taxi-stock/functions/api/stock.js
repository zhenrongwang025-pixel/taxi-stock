export async function onRequestGet({ env }) {
  const { results } = await env["taxi‑stock9"].prepare("SELECT name, qty, safe FROM stock;").all();
  return Response.json({ stock: results });
}

export async function onRequestPost({ env, request }) {
  const body = await request.json();
  const { name, qty, safe, action, logRow } = body;

  await env["taxi‑stock9"].prepare(`
    INSERT INTO stock(name,qty,safe) VALUES(?,?,?)
    ON CONFLICT(name) DO UPDATE SET qty=excluded.qty, safe=excluded.safe;
  `).bind(name, qty, safe).run();

  if(logRow){
    await env["taxi‑stock9"].prepare(`
      INSERT INTO log(ts,date,time,type,goods,qty,handler,plate,tel,reason,receiver)
      VALUES(?,?,?,?,?,?,?,?,?,?,?);
    `).bind(
      logRow.ts, logRow.date, logRow.time, logRow.type, logRow.goods, logRow.qty,
      logRow.handler, logRow.plate, logRow.tel, logRow.reason, logRow.receiver
    ).run();
  }
  return Response.json({ ok:true });
}
