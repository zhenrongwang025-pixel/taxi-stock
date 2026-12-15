export async function onRequestPost({ env, request }) {
  const body = await request.json().catch(() => ({}));
  const 輸入密碼 = body.密碼;
  const 正確密碼 = env.應用密碼;

  if (!正確密碼) {
    return Response.json({ 好的: false, 消息: "後台未設置【應用密碼】變數" }, { status: 500 });
  }
  if (輸入密碼 === 正確密碼) {
    return Response.json({ 好的: true, 令牌: "好的" });
  }
  return Response.json({ 好的: false, 消息: "密碼錯誤" }, { status: 401 });
}
