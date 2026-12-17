const WORKER_URL = "https://taxi-stock-api.zhenrongwang025.workers.dev";

const loginBox = document.getElementById('loginBox');
const mainApp = document.getElementById('mainApp');
const pwdInput = document.getElementById('pwdInput');
const loginBtn = document.getElementById('loginBtn');
const loginMsg = document.getElementById('loginMsg');

// 面板
const panelStock = document.getElementById('panelStock');
const panelIn = document.getElementById('panelIn');
const panelOut = document.getElementById('panelOut');
const panelLog = document.getElementById('panelLog');

const btnStock = document.getElementById('btnStock');
const btnIn = document.getElementById('btnIn');
const btnOut = document.getElementById('btnOut');
const btnLog = document.getElementById('btnLog');

// 登入
loginBtn.onclick = async () => {
  loginMsg.textContent = '';
  const pwd = pwdInput.value.trim();
  try {
    const res = await fetch(`${WORKER_URL}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pwd })
    });
    const data = await res.json();
    if (data.ok) {
      loginBox.classList.add('hidden');
      mainApp.classList.remove('hidden');
      loadStock();
    } else {
      loginMsg.textContent = data.msg || '密碼錯誤';
    }
  } catch (err) {
    loginMsg.textContent = '連接後端失敗：' + err.message;
  }
};

// 切換面板
function hideAllPanel() {
  panelStock.classList.add('hidden');
  panelIn.classList.add('hidden');
  panelOut.classList.add('hidden');
  panelLog.classList.add('hidden');
}
btnStock.onclick = () => { hideAllPanel(); panelStock.classList.remove('hidden'); loadStock(); };
btnIn.onclick = () => { hideAllPanel(); panelIn.classList.remove('hidden'); };
btnOut.onclick = () => { hideAllPanel(); panelOut.classList.remove('hidden'); };
btnLog.onclick = () => { hideAllPanel(); panelLog.classList.remove('hidden'); loadLog(); };

// 載入庫存
async function loadStock() {
  const res = await fetch(`${WORKER_URL}/api/stock`);
  const list = await res.json();
  const tb = document.getElementById('stockTable');
  tb.innerHTML = "";
  list.forEach(row => {
    tb.innerHTML += `<tr><td>${row.name}</td><td>${row.quantity}</td></tr>`;
  });
}

// 入庫提交
document.getElementById('submitIn').onclick = async () => {
  const item = document.getElementById('inItem').value;
  const qty = Number(document.getElementById('inQty').value);
  const msgEl = document.getElementById('msgIn');
  msgEl.textContent = "";
  if (!qty || qty <= 0) { msgEl.textContent = "請輸入正確數量"; return; }
  const res = await fetch(`${WORKER_URL}/api/stock/in`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ item, qty })
  });
  const d = await res.json();
  if (d.ok) { msgEl.textContent = "入庫成功"; loadStock(); }
  else msgEl.textContent = d.msg;
};

// 出庫提交 + 校驗規則
document.getElementById('submitOut').onclick = async () => {
  const item = document.getElementById('outItem').value;
  const qty = Number(document.getElementById('outQty').value);
  const handler = document.getElementById('outHandler').value;
  const purpose = document.getElementById('outPurpose').value;
  const plate = document.getElementById('outPlate').value.trim();
  const phone = document.getElementById('outPhone').value.trim();
  const receiver = document.getElementById('outReceiver').value.trim();
  const reason = document.getElementById('outReason').value.trim();
  const msgEl = document.getElementById('msgOut');
  msgEl.textContent = "";

  if (!qty || qty <= 0) { msgEl.textContent = "數量錯誤"; return; }

  // 校驗
  if (purpose === "新裝" || purpose === "更換") {
    if (!/^[A-Z]/.test(plate)) { msgEl.textContent = "車牌必須以大寫英文字母開頭"; return; }
    if (!phone) { msgEl.textContent = "聯絡電話必填"; return; }
  }
  if (purpose === "出貨") {
    if (!receiver) { msgEl.textContent = "收貨方必填"; return; }
  }

  const res = await fetch(`${WORKER_URL}/api/stock/out`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ item, qty, handler, purpose, plate, phone, receiver, reason })
  });
  const d = await res.json();
  if (d.ok) { msgEl.textContent = "出庫成功"; loadStock(); loadLog(); }
  else msgEl.textContent = d.msg;
};

// 載入流水
async function loadLog() {
  const res = await fetch(`${WORKER_URL}/api/log`);
  const list = await res.json();
  const tb = document.getElementById('logTable');
  tb.innerHTML = "";
  list.forEach(row => {
    tb.innerHTML += `<tr>
      <td>${row.created_at}</td>
      <td>${row.type === 'in' ? '入庫' : '出庫'}</td>
      <td>${row.item}</td>
      <td>${row.quantity}</td>
      <td>${row.handler}</td>
      <td>${row.purpose}</td>
      <td>${row.plate}</td>
      <td>${row.receiver}</td>
      <td>${row.reason}</td>
    </tr>`;
  });
}
