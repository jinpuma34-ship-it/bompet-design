// 화면(와이어프레임)에서 뽑아낸 데이터 모양. 나중에 DB 테이블이 된다.

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
};

export type Pet = {
  id: string;
  ownerId: string; // 이 반려동물을 등록한 보호자(User.id)
  name: string;
  kind: string; // 강아지 / 고양이 / 기타
  breed: string; // 품종
  age: string;
  notes: string; // 돌봄 특이사항
};

export type Schedule = {
  id: string;
  ownerId: string;
  petId: string;
  start: string; // YYYY-MM-DD
  end: string; // YYYY-MM-DD
  tasks: string[]; // 날짜마다 똑같이 적용되는 할 일 목록
  notes: string; // 주의사항
  guardianPhone: string; // 비상 연락처: 보호자
  hospital: string; // 비상 연락처: 동물병원
  token: string; // 돌봄자 공유 링크에 들어가는 추측 불가능한 값
  createdAt: string;
};
