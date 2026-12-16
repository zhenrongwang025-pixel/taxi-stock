// stock.js
export async function onRequestGet({ env }) {
  return env.D1.prepare("SELECT * FROM stock").all();
}
