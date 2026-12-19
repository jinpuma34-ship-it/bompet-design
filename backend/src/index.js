import "dotenv/config";
import express from "express";
import cors from "cors";
import { initDb } from "./db.js";
import authRouter from "./routes/auth.js";

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET 환경 변수가 없습니다. backend/.env 파일을 확인하세요.");
  process.exit(1);
}

const app = express();

// 화면(프론트엔드) 주소에서 오는 요청만 허용한다. 여러 개면 쉼표(,)로 구분한다.
const allowedOrigins = (process.env.CORS_ORIGIN ?? "http://localhost:3000")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

// 서버가 살아 있는지 확인하는 주소 (Render 상태 확인에도 사용)
app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/auth", authRouter);

// 없는 주소
app.use((_req, res) => res.status(404).json({ message: "존재하지 않는 주소입니다." }));

// 예상하지 못한 오류: 내부 내용은 숨기고 서버 로그에만 남긴다.
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ message: "서버에 문제가 생겼습니다. 잠시 후 다시 시도해 주세요." });
});

const port = Number(process.env.PORT) || 4000;

initDb()
  .then(() => {
    app.listen(port, () => console.log(`봄펫 백엔드 실행 중: http://localhost:${port}`));
  })
  .catch((err) => {
    console.error("DB 연결 또는 테이블 생성에 실패했습니다.", err.message);
    process.exit(1);
  });
