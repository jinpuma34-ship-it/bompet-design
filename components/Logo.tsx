// 봄펫 로고. 스타일 가이드의 512px 프레임 기준 위치와 크기를 그대로 따른다.
const layers = {
  default: [
    { file: "729896f03620d6f8.svg", x: 256.01, y: 52, width: 286.011 },
    { file: "4363b42bef12193d.svg", x: 258.6, y: 407, width: 281.318 },
  ],
  splash: [
    { file: "8eb3583e83bac536.svg", x: 253.71, y: 129.8432, width: 14.0191 },
    { file: "84e1a44021729e73.svg", x: 224.27, y: 248.1664, width: 15.8884 },
    { file: "c95f0485695ec0db.svg", x: 328.94, y: 303.5648, width: 15.421 },
    { file: "b715bddb52fe307b.svg", x: 255.58, y: 52, width: 355.15 },
  ],
} as const;

const pct = (px: number) => `${(px / 512) * 100}%`;

export default function Logo({
  variant = "default",
  size = 96,
  className = "",
}: {
  variant?: "default" | "splash";
  size?: number;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label="봄펫"
      className={`relative aspect-square shrink-0 overflow-hidden ${className}`}
      style={{ width: size }}
    >
      {layers[variant].map(({ file, x, y, width }) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={file}
          src={`/assets/${file}`}
          alt=""
          className="absolute h-auto -translate-x-1/2"
          style={{ left: pct(x), top: pct(y), width: pct(width) }}
        />
      ))}
    </div>
  );
}
