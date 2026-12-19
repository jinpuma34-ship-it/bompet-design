import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../db.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

// 와이어프레임(회원가입 화면)의 안내 문구와 같은 규칙을 쓴다.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
const loginFailMessage = "아이디 또는 비밀번호가 올바르지 않습니다. 입력한 정보를 다시 확인해주세요.";

function normalizePhone(value) {
  return String(value ?? "").replace(/\D/g, "");
}

function publicUser(row) {
  return { id: row.id, name: row.name, email: row.email, phone: row.phone };
}

function signToken(userId) {
  return jwt.sign({}, process.env.JWT_SECRET, { subject: String(userId), expiresIn: "7d" });
}

// 회원가입
router.post("/signup", async (req, res) => {
  const name = String(req.body?.name ?? "").trim();
  const email = String(req.body?.email ?? "").trim().toLowerCase();
  const phone = normalizePhone(req.body?.phone);
  const password = String(req.body?.password ?? "");
  const passwordConfirm = String(req.body?.passwordConfirm ?? "");

  // 입력값 검사 (필드별 오류 메시지)
  const errors = {};
  if (!name) errors.name = "이름을 입력해 주세요.";
  if (!emailPattern.test(email)) errors.email = "올바른 이메일 형식으로 입력해 주세요.";
  if (phone.length < 10 || phone.length > 11) errors.phone = "전화번호를 숫자 10~11자리로 입력해 주세요.";
  if (!passwordPattern.test(password)) errors.password = "영문과 숫자를 포함해 8자 이상 입력해 주세요.";
  else if (password !== passwordConfirm) errors.passwordConfirm = "비밀번호가 일치하지 않습니다.";

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ message: "입력한 정보를 확인해 주세요.", errors });
  }

  // 중복 확인
  const dup = await pool.query("SELECT email, phone FROM users WHERE email = $1 OR phone = $2", [email, phone]);
  if (dup.rowCount > 0) {
    const dupErrors = {};
    if (dup.rows.some((r) => r.email === email)) dupErrors.email = "이미 가입된 이메일입니다.";
    if (dup.rows.some((r) => r.phone === phone)) dupErrors.phone = "이미 가입된 전화번호입니다.";
    return res.status(409).json({ message: "이미 가입된 정보가 있습니다.", errors: dupErrors });
  }

  // 비밀번호는 원문이 아니라 해시(되돌릴 수 없는 값)로만 저장한다.
  const passwordHash = await bcrypt.hash(password, 10);
  const inserted = await pool.query(
    "INSERT INTO users (name, email, phone, password_hash) VALUES ($1, $2, $3, $4) RETURNING id, name, email, phone",
    [name, email, phone, passwordHash],
  );

  const user = publicUser(inserted.rows[0]);
  res.status(201).json({ user, token: signToken(user.id) });
});

// 로그인
router.post("/login", async (req, res) => {
  const email = String(req.body?.email ?? "").trim().toLowerCase();
  const password = String(req.body?.password ?? "");

  if (!email || !password) {
    return res.status(400).json({ message: "이메일과 비밀번호를 입력해 주세요." });
  }

  const found = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
  const row = found.rows[0];
  // 이메일이 없는 경우와 비밀번호가 틀린 경우를 같은 메시지로 답한다. (어느 쪽이 틀렸는지 알려주지 않는다)
  const ok = row ? await bcrypt.compare(password, row.password_hash) : false;
  if (!ok) {
    return res.status(401).json({ message: loginFailMessage });
  }

  res.json({ user: publicUser(row), token: signToken(row.id) });
});

// 내 정보 (로그인한 사람만)
router.get("/me", requireAuth, async (req, res) => {
  const found = await pool.query("SELECT id, name, email, phone FROM users WHERE id = $1", [req.userId]);
  if (found.rowCount === 0) {
    return res.status(401).json({ message: "계정을 찾을 수 없습니다. 다시 로그인해 주세요." });
  }
  res.json({ user: publicUser(found.rows[0]) });
});

export default router;
