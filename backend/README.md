# 봄펫 백엔드

보호자 회원가입, 로그인, 내 정보 확인 API 입니다. (Express + PostgreSQL)

자세한 요청/응답 예시는 [API 기능 명세서](./API.md)를 보세요.

## API

| 메서드 | 주소 | 설명 |
|---|---|---|
| GET | `/health` | 서버 상태 확인 |
| POST | `/auth/signup` | 회원가입 `{ name, email, phone, password, passwordConfirm }` |
| POST | `/auth/login` | 로그인 `{ email, password }` → `{ user, token }` |
| GET | `/auth/me` | 내 정보 (헤더 `Authorization: Bearer 토큰`) |

- 비밀번호는 원문이 아니라 해시(bcrypt)로만 저장합니다.
- 로그인 토큰(JWT)은 7일 동안 유효합니다.
- 이메일이 없는 경우와 비밀번호가 틀린 경우는 같은 문구로 답합니다.

## 환경 변수

| 이름 | 설명 |
|---|---|
| `DATABASE_URL` | PostgreSQL 주소 |
| `JWT_SECRET` | 로그인 토큰을 만드는 비밀 문자열 (길고 무작위로) |
| `CORS_ORIGIN` | 화면(프론트엔드) 주소. 여러 개면 쉼표로 구분 |
| `PORT` | 포트 (Render 가 자동으로 넣어 줌) |

배포한 서버가 정상으로 처리하는지 확인하려면 `node scripts/check-api.js` 를 실행합니다. (요청 8개의 상태 코드와 응답을 차례로 보여 줍니다)

로컬 실행: `backend/.env.example` 을 복사해서 `backend/.env` 를 만들고 값을 채운 뒤 실행합니다.

```bash
cd backend
npm install
npm run dev
```

## Render 에 배포하기

1. Render 에서 **PostgreSQL** 을 만든다. (Internal Database URL 을 복사)
2. **New → Web Service** 로 이 GitHub 저장소를 연결한다.
3. 설정:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Health Check Path: `/health`
4. Environment 에 `DATABASE_URL`, `JWT_SECRET`, `CORS_ORIGIN`(Vercel 주소) 을 넣는다.
5. 배포가 끝나면 `https://서버주소/health` 가 `{"ok":true}` 를 돌려주는지 확인한다.
6. 프론트엔드(Vercel)에는 `NEXT_PUBLIC_API_URL` 에 이 서버 주소를 넣는다.

> 무료 플랜의 서버는 한동안 쓰지 않으면 잠들어서 첫 요청이 느릴 수 있습니다.
