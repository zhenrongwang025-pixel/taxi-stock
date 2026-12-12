{\rtf1\ansi\ansicpg950\cocoartf2870
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fmodern\fcharset0 Courier;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue0;}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c0;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs26 \cf0 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 // \uc0\u36889 \u35041 \u25913 \u20320 \u30340 \u23494 \u30908 \u65281 \u65281 \u65281 \
const PASSWORD = "stock0417;\
\
export async function onRequest(\{ request, env \}) \{\
  const pwd = request.headers.get("x-pwd");\
  const url = new URL(request.url);\
\
  if(request.method === "POST")\{\
    const body = await request.json();\
    if(body.checkPwd)\{\
      return Response.json(\{ ok: body.checkPwd === PASSWORD \});\
    \}\
    if(body.action === "in")\{\
      await env.DB.prepare(`\
        INSERT INTO stock_log(action_type,item_id,qty,handler) VALUES (?,?,?,?)\
      `).bind("\uc0\u20837 \u24235 ", body.itemId, body.qty, "\u31995 \u32113 ").run();\
      return Response.json(\{ ok:true \});\
    \}\
    if(body.action === "out")\{\
      await env.DB.prepare(`\
        INSERT INTO stock_log(action_type,item_id,qty,handler,plate,phone,receiver,note)\
        VALUES (?,?,?,?,?,?,?,?)\
      `).bind(body.actionType, body.itemId, body.qty, body.handler, body.plate, body.phone, body.receiver, body.note).run();\
      return Response.json(\{ ok:true \});\
    \}\
  \}\
\
  const items = await env.DB.prepare("SELECT * FROM items").all();\
  const stock = await env.DB.prepare("SELECT * FROM stock_summary").all();\
  const log = await env.DB.prepare(`\
    SELECT l.*, i.name FROM stock_log l\
    LEFT JOIN items i ON l.item_id = i.id\
    ORDER BY l.created_at DESC LIMIT 100\
  `).all();\
  const today = await env.DB.prepare(`\
    SELECT action_type, SUM(qty) as cnt FROM stock_log\
    WHERE DATE(created_at) = DATE('now','+8 hours')\
    GROUP BY action_type\
  `).all();\
  const stat = \{in:0,install:0,replace:0,shipping:0\};\
  today.results.forEach(r=>\{\
    if(r.action_type==="\uc0\u20837 \u24235 ") stat.in = r.cnt;\
    if(r.action_type==="\uc0\u26032 \u35037 ") stat.install = r.cnt;\
    if(r.action_type==="\uc0\u26356 \u25563 ") stat.replace = r.cnt;\
    if(r.action_type==="\uc0\u20986 \u36008 ") stat.shipping = r.cnt;\
  \})\
  return Response.json(\{\
    items: items.results,\
    stock: stock.results,\
    log: log.results,\
    today: stat\
  \})\
\}\
}