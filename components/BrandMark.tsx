import Image from 'next/image'

interface BrandMarkProps {
  compact?: boolean
  light?: boolean
}

export default function BrandMark({
  compact = false,
  light = false,
}: BrandMarkProps) {
  return (
    <div
      className="inline-flex items-center gap-3"
      aria-label="コーチルーキーズ"
    >
      {/* 🧠 一貫性・ハロー効果：サイト全体で同じ公式ロゴを使用し、ブランド認知を揃える */}
      <Image
        src="/logo-mark.png"
        alt=""
        width={44}
        height={44}
        className="h-11 w-11 object-contain"
        aria-hidden="true"
      />
      {!compact && (
        <span
          className={`text-sm font-black tracking-[0.08em] sm:text-base ${light ? 'text-white' : 'text-ink'}`}
        >
          コーチルーキーズ
        </span>
      )}
    </div>
  )
}
