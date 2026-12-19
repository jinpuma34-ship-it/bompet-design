import pg from "pg";

// DATABASE_URL 은 환경 변수로만 받는다. (코드나 GitHub에 올리지 않는다)
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error("DATABASE_URL 환경 변수가 없습니다. backend/.env 파일을 확인하세요.");
  process.exit(1);
}

// Render 의 PostgreSQL 은 SSL 연결이 필요하다. 로컬 DB(localhost)는 SSL 없이 연결한다.
const isLocal = /localhost|127\.0\.0\.1/.test(connectionString);

export const pool = new pg.Pool({
  connectionString,
  ssl: isLocal ? false : { rejectUnauthorized: false },
});

// 서버가 시작할 때 users 테이블이 없으면 만든다.
export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
}
