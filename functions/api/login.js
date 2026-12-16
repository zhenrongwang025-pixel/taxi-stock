{\rtf1\ansi\ansicpg950\cocoartf2870
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fmodern\fcharset0 Courier;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue0;}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c0;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs26 \cf0 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 export async function onRequestPost(\{ request, env \}) \{\
  const body = await request.json();\
  const inputPwd = body.password;\
  const correctPwd = env.APP_PASSWORD;\
\
  if (!correctPwd) \{\
    return Response.json(\{ok:false, msg:'\uc0\u24460 \u31471 \u26410 \u35373 \u23450 \u23494 \u30908 \u35722 \u25976 '\}, \{status:500\});\
  \}\
  if (inputPwd === correctPwd) \{\
    return Response.json(\{ok:true, msg:'\uc0\u30331 \u20837 \u25104 \u21151 '\});\
  \} else \{\
    return Response.json(\{ok:false, msg:'\uc0\u23494 \u30908 \u37679 \u35492 '\});\
  \}\
\}\
}