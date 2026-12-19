import jwt from "jsonwebtoken";

// 요청 헤더의 "Authorization: Bearer 토큰" 을 검사한다.
// 통과하면 req.userId 에 로그인한 사용자 id 를 넣는다.
export function requireAuth(req, res, next) {
  const header = req.headers.authorization ?? "";
  const [type, token] = header.split(" ");

  if (type !== "Bearer" || !token) {
    return res.status(401).json({ message: "로그인이 필요합니다." });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = Number(payload.sub);
    next();
  } catch {
    return res.status(401).json({ message: "로그인이 만료되었거나 올바르지 않습니다. 다시 로그인해 주세요." });
  }
}
