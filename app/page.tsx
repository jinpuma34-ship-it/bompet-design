
import Link from "next/link";

const versions = [
  { id: 'guardian', name: '보호자 앱', description: '반려동물 주인(보호자)이 로그인해서 돌봄 일정을 만들고 링크로 공유하는 실제 서비스 화면' },
  { id: 'wireframe', name: 'Wireframe', description: '기존 웹·모바일 로우파이 와이어프레임' },
  { id: 'style-guide', name: 'Style Guide', description: '디자인과 개발에서 공통으로 따르는 컬러, 타이포그래피, 컴포넌트 및 간격 기준' },
] as const

export default function VersionIndex() {
  return (
    <main className="min-h-screen bg-neutral-50 px-4 py-12 text-neutral-900 sm:py-20" style={{ fontFamily: "'NanumSquareRound', sans-serif" }}>
      <div className="mx-auto max-w-2xl">
        <p className="text-sm font-bold text-blue-700">봄펫 디자인 문서</p>
        <h1 className="mt-3 text-2xl font-bold sm:text-3xl">미리보기 선택</h1>
        <p className="mt-3 text-sm leading-relaxed text-neutral-700">화면을 둘러보거나, 디자인과 개발에 적용하는 공통 기준을 확인하세요.</p>
        <nav aria-label="브라우저 미리보기" className="mt-8 grid gap-4 sm:grid-cols-2">
          {versions.map(({ id, name, description }) => (
            <Link key={id} href={`/${id}`} className="grid gap-2 rounded-2xl border border-neutral-200 bg-white p-5 hover:border-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
              <span className="text-lg font-bold">{name}</span>
              <span className="text-sm leading-relaxed text-neutral-700">{description}</span>
              <span className="mt-2 text-sm font-bold text-blue-700">미리보기 열기 <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </nav>
      </div>
    </main>
  )
}
