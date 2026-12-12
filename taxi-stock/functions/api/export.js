{\rtf1\ansi\ansicpg950\cocoartf2870
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fmodern\fcharset0 Courier;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue0;}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c0;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs26 \cf0 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 const PASSWORD = "stock0417;\
\
export async function onRequest(\{ request, env \}) \{\
  if(request.headers.get("x-pwd") !== PASSWORD)\{\
    return new Response("Unauthorized",\{status:401\});\
  \}\
  const \{ results \} = await env.DB.prepare(`\
    SELECT l.created_at, l.action_type, i.name, l.qty, l.handler, l.plate, l.phone, l.receiver, l.note\
    FROM stock_log l LEFT JOIN items i ON l.item_id = i.id ORDER BY l.created_at\
  `).all();\
  let csv = "\uc0\u26178 \u38291 ,\u21205 \u20316 ,\u21697 \u21517 ,\u25976 \u37327 ,\u32147 \u25163 \u20154 ,\u36554 \u29260 ,\u38651 \u35441 ,\u25910 \u36008 \u26041 ,\u20633 \u35387 \\n";\
  results.forEach(r=>\{\
    csv += `$\{r.created_at\},$\{r.action_type\},$\{r.name\},$\{r.qty\},$\{r.handler\},$\{r.plate||""\},$\{r.phone||""\},$\{r.receiver||""\},$\{r.note||""\}\\n`;\
  \})\
  return new Response(csv, \{\
    headers: \{ "Content-Type": "text/csv;charset=utf-8" \}\
  \})\
\}\
}