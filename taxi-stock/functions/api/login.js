export async function onRequestPost({ env, request }) {
  const body = await request.json().catch(() => ({}));
  const inputPwd = body.password;
  const correctPwd = env.APP_PASSWORD;

  if (!correctPwd) {
    return Response.json({ ok: false, msg: "後台未設定 APP_PASSWORD" }, { status: 500 });
  }
  if (inputPwd === correctPwd) {
    return Response.json({ ok: true, token: "ok" });
  }
  return Response.json({ ok: false, msg: "密碼錯誤" }, { status: 401 });
}
