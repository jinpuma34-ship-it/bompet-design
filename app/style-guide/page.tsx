import Link from "next/link";
import StyleGuide from './StyleGuide'

export const metadata = { title: "Style Guide · 봄펫 디자인 문서" };

export default function StyleGuideDocument() {
  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900" style={{ fontFamily: "'NanumSquareRound', sans-serif" }}>
      <header className="border-b border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-[1000px] gap-2 px-8 pb-6 pt-3">
          <Link href="/" className="inline-flex min-h-11 w-fit items-center rounded-lg text-sm font-semibold text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
            ← 미리보기 선택으로
          </Link>
          <h1 className="text-2xl font-bold">Style Guide</h1>
          <p className="text-sm leading-relaxed text-neutral-700">봄펫 웹·모바일의 로고, 컬러, 타이포그래피, 컴포넌트 및 간격을 정의합니다. 디자인과 개발에서 이 문서를 공통 기준으로 사용합니다.</p>
        </div>
      </header>
      <StyleGuide />
    </main>
  )
}
