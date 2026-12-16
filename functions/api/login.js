export async function onRequestPost({ request, env }) {
  const body = await request.json();
  const inputPwd = body.password;
  const correctPwd = env.APP_PASSWORD;

  if (!correctPwd) {
    return Response.json({ok:false, msg:'後端未設定密碼變數'}, {status:500});
  }
  if (inputPwd === correctPwd) {
    return Response.json({ok:true, msg:'登入成功'});
  } else {
    return Response.json({ok:false, msg:'密碼錯誤'});
  }
}
