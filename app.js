const WORKER_URL = "https://taxi-stock-api.zhenrongwang025.worker.workers.dev";

const loginBox = document.getElementById('loginBox');
const mainApp = document.getElementById('mainApp');
const pwdInput = document.getElementById('pwdInput');
const loginBtn = document.getElementById('loginBtn');
const loginMsg = document.getElementById('loginMsg');

loginBtn.onclick = async () => {
  loginMsg.textContent = '';
  const pwd = pwdInput.value.trim();
  try {
    const res = await fetch(`${WORKER_URL}/api/login`, {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({password: pwd})
    });
    const data = await res.json();
    if (data.ok) {
      loginBox.classList.add('hidden');
      mainApp.classList.remove('hidden');
    } else {
      loginMsg.textContent = data.msg || '密碼錯誤';
    }
  } catch (err) {
    loginMsg.textContent = '連接後端失敗：' + err.message;
  }
};
