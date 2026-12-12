{\rtf1\ansi\ansicpg950\cocoartf2870
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fmodern\fcharset0 Courier;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue0;}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c0;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs26 \cf0 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 const API = "/api/stock";\
let token = localStorage.getItem("stockPwd");\
\
function getPwd()\{ return token; \}\
\
async function req(url,method="GET",body=null)\{\
  const opt = \{method,headers:\{"Content-Type":"application/json","x-pwd":getPwd()\}\};\
  if(body) opt.body = JSON.stringify(body);\
  const r = await fetch(url,opt);\
  const j = await r.json();\
  if(!r.ok) alert(j.msg||"\uc0\u37679 \u35492 ");\
  return j;\
\}\
\
async function login()\{\
  const p = document.getElementById("pwdInput").value;\
  const chk = await req(API, "POST", \{checkPwd:p\});\
  if(chk.ok)\{\
    token = p;\
    localStorage.setItem("stockPwd",p);\
    document.getElementById("loginBox").style.display="none";\
    document.getElementById("mainBox").style.display="block";\
    loadAll();\
  \}else\{\
    alert("\uc0\u23494 \u30908 \u37679 \u35492 ");\
  \}\
\}\
\
async function loadItems()\{\
  const d = await req(API);\
  const selIn = document.getElementById("inItem");\
  const selOut = document.getElementById("outItem");\
  selIn.innerHTML = ""; selOut.innerHTML = "";\
  d.items.forEach(it=>\{\
    selIn.innerHTML += `<option value="$\{it.id\}">$\{it.name\}</option>`;\
    selOut.innerHTML += `<option value="$\{it.id\}">$\{it.name\}</option>`;\
  \});\
\}\
\
async function loadStock()\{\
  const d = await req(API);\
  const tb = document.getElementById("stockTable");\
  tb.innerHTML = `<tr><th>\uc0\u21697 \u21517 </th><th>\u29694 \u26377 \u25976 \u37327 </th></tr>`;\
  d.stock.forEach(r=>\{\
    tb.innerHTML += `<tr><td>$\{r.name\}</td><td>$\{r.current_qty\}</td></tr>`;\
  \})\
\}\
\
async function loadLog()\{\
  const d = await req(API);\
  const tb = document.getElementById("logTable");\
  tb.innerHTML = `<tr><th>\uc0\u26178 \u38291 </th><th>\u21205 \u20316 </th><th>\u21697 \u21517 </th><th>\u25976 \u37327 </th><th>\u32147 \u25163 \u20154 </th><th>\u36554 \u29260 </th><th>\u25910 \u36008 \u26041 </th></tr>`;\
  d.log.forEach(r=>\{\
    tb.innerHTML += `<tr>\
      <td>$\{r.created_at\}</td>\
      <td>$\{r.action_type\}</td>\
      <td>$\{r.name\}</td>\
      <td>$\{r.qty\}</td>\
      <td>$\{r.handler\}</td>\
      <td>$\{r.plate||""\}</td>\
      <td>$\{r.receiver||""\}</td>\
    </tr>`;\
  \})\
\}\
\
async function loadTodayStat()\{\
  const d = await req(API);\
  const s = d.today;\
  document.getElementById("todayStat").innerText =\
    `\uc0\u20837 \u24235 \u65306 $\{s.in||0\}\u65372 \u26032 \u35037 \u65306 $\{s.install||0\}\u65372 \u26356 \u25563 \u65306 $\{s.replace||0\}\u65372 \u20986 \u36008 \u65306 $\{s.shipping||0\}`;\
\}\
\
async function loadAll()\{\
  await loadItems(); await loadStock(); await loadLog(); await loadTodayStat();\
\}\
\
async function stockIn()\{\
  const body = \{\
    action:"in",\
    itemId: document.getElementById("inItem").value,\
    qty: Number(document.getElementById("inQty").value)\
  \};\
  await req(API,"POST",body);\
  loadAll();\
\}\
\
async function stockOut()\{\
  const plate = document.getElementById("plate").value.trim();\
  const receiver = document.getElementById("receiver").value.trim();\
  const type = document.getElementById("outType").value;\
  //\uc0\u26657 \u39511 \
  if((type==="\uc0\u26032 \u35037 "||type==="\u26356 \u25563 ") && !/^[A-Z]/.test(plate))\{\
    alert("\uc0\u26032 \u35037 /\u26356 \u25563 \u36554 \u29260 \u24517 \u38920 \u20197 \u22823 \u23531 \u33521 \u25991 \u23383 \u27597 \u38283 \u38957 ");return;\
  \}\
  if(type==="\uc0\u20986 \u36008 " && receiver==="")\{\
    alert("\uc0\u20986 \u36008 \u35201 \u22635 \u25910 \u36008 \u26041 ");return;\
  \}\
  const body = \{\
    action:"out",\
    itemId: document.getElementById("outItem").value,\
    qty: Number(document.getElementById("outQty").value),\
    actionType: type,\
    handler: document.getElementById("handler").value,\
    plate,\
    phone: document.getElementById("phone").value.trim(),\
    receiver,\
    note: document.getElementById("note").value.trim()\
  \};\
  await req(API,"POST",body);\
  loadAll();\
\}\
\
async function exportCsv()\{\
  const r = await fetch("/api/export",\{headers:\{"x-pwd":getPwd()\}\});\
  const blob = await r.blob();\
  const a = document.createElement("a");\
  a.href = URL.createObjectURL(blob);\
  a.download = "stock_log.csv";\
  a.click();\
\}\
\
if(token)\{\
  document.getElementById("loginBox").style.display="none";\
  document.getElementById("mainBox").style.display="block";\
  loadAll();\
\}\
}