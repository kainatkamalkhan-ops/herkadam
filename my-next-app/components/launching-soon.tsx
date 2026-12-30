import { HerKadamLogo } from "@/components/ui/brand/her-kadam-logo"

export function LaunchingSoon() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[oklch(0.97_0.01_60)] px-6">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-16 top-10 h-56 w-56 rounded-full bg-[oklch(0.75_0.12_20_/_0.18)] blur-3xl" />
        <div className="absolute -right-10 bottom-16 h-64 w-64 rounded-full bg-[oklch(0.55_0.12_320_/_0.16)] blur-3xl" />
        <svg
          className="absolute inset-x-0 bottom-0 h-40 w-full"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            d="M0 210 C180 150 280 250 430 190 C590 126 700 230 860 176 C1020 122 1160 210 1440 150 L1440 320 L0 320 Z"
            fill="#e7c9d6"
            opacity="0.55"
          />
          <path
            d="M0 240 C220 190 340 270 520 220 C720 164 860 260 1040 214 C1200 176 1320 240 1440 206 L1440 320 L0 320 Z"
            fill="#d7b7cf"
            opacity="0.5"
          />
          <path
            d="M0 268 C260 230 420 300 640 258 C860 216 1040 292 1440 246 L1440 320 L0 320 Z"
            fill="#c9a3c4"
            opacity="0.38"
          />
        </svg>
      </div>
      <div className="relative z-10 flex flex-col items-center text-center">
        <HerKadamLogo variant="hero-circle" size="hero" priority />
        <p className="mt-2 text-sm font-medium tracking-wide text-plum-light uppercase">
          Her Kadam
        </p>
        <h1 className="mt-6 font-brand text-5xl text-plum sm:text-6xl">Launching soon</h1>
      </div>
    </main>
  )
}