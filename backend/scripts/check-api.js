// 배포된 서버가 정상으로 처리하는지 차례로 확인하는 스크립트
//
// 사용법 (backend 폴더에서):
//   node scripts/check-api.js                          → Render 에 배포한 서버 확인
//   node scripts/check-api.js http://localhost:4000    → 내 컴퓨터 서버 확인
//
// 실행할 때마다 새 테스트 계정이 만들어진다. (이메일에 현재 시각이 들어가 중복되지 않는다)

const baseUrl = (process.argv[2] ?? "https://bompet-design-1.onrender.com").replace(/\/$/, "");

const stamp = Date.now();
const account = {
  name: "점검용 계정",
  email: `check-${stamp}@example.com`,
  phone: `010${String(stamp).slice(-8)}`,
  password: "check1234",
  passwordConfirm: "check1234",
};

let passed = 0;
let failed = 0;
let token = "";

async function call(title, method, path, { body, auth, expect }) {
  const headers = { "Content-Type": "application/json" };
  if (auth) headers.Authorization = `Bearer ${auth}`;

  let status = 0;
  let data = {};
  try {
    const res = await fetch(`${baseUrl}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
    status = res.status;
    data = await res.json().catch(() => ({}));
  } catch (err) {
    data = { error: `서버에 연결하지 못했습니다 (${err.message})` };
  }

  const ok = status === expect;
  ok ? passed++ : failed++;

  // 토큰은 길어서 앞부분만 보여 준다.
  const shown = JSON.parse(JSON.stringify(data));
  if (shown.token) shown.token = `${shown.token.slice(0, 20)}...`;

  console.log(`\n${ok ? "✅" : "❌"} ${title}`);
  console.log(`   요청: ${method} ${path}`);
  console.log(`   응답: ${status} (기대한 값 ${expect})`);
  console.log(`   내용: ${JSON.stringify(shown)}`);
  return data;
}

console.log(`서버 주소: ${baseUrl}`);
console.log("(무료 서버가 잠들어 있으면 첫 요청이 30초~1분 걸릴 수 있습니다)");

await call("1. 서버 상태 확인", "GET", "/health", { expect: 200 });
await call("2. 회원가입 (성공)", "POST", "/auth/signup", { body: account, expect: 201 });
await call("3. 회원가입 (같은 이메일 → 중복 오류)", "POST", "/auth/signup", { body: account, expect: 409 });
await call("4. 회원가입 (약한 비밀번호 → 입력 오류)", "POST", "/auth/signup", {
  body: { ...account, email: `weak-${stamp}@example.com`, phone: "01000000000", password: "abc", passwordConfirm: "abc" },
  expect: 400,
});

const login = await call("5. 로그인 (성공)", "POST", "/auth/login", {
  body: { email: account.email, password: account.password },
  expect: 200,
});
token = login.token ?? "";

await call("6. 로그인 (틀린 비밀번호)", "POST", "/auth/login", {
  body: { email: account.email, password: "wrong12345" },
  expect: 401,
});
await call("7. 내 정보 조회 (토큰 있음)", "GET", "/auth/me", { auth: token, expect: 200 });
await call("8. 내 정보 조회 (토큰 없음)", "GET", "/auth/me", { expect: 401 });

console.log(`\n==== 결과: ${passed}개 성공, ${failed}개 실패 ====`);
process.exit(failed === 0 ? 0 : 1);
