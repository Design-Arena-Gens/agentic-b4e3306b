import Image from "next/image";

export default function Home() {
  return (
    <main className="sky relative flex min-h-screen flex-col items-center justify-center overflow-hidden text-white">
      <div className="sun-glow" />
      <div className="starfield" />
      <div className="cloud cloud-one" />
      <div className="cloud cloud-two" />
      <div className="cloud cloud-three" />
      <div className="cloud cloud-four" />

      <div className="mario-flight">
        <Image
          src="/mario.svg"
          alt="Mario soaring through the sky"
          fill
          priority
          sizes="(max-width: 768px) 60vw, 22vw"
          className="flying-mario"
        />
      </div>

      <section className="relative z-20 flex flex-col items-center gap-6 px-6 text-center drop-shadow-[0_8px_16px_rgba(0,0,0,0.35)] md:px-12">
        <p className="rounded-full bg-white/10 px-6 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-white/90 backdrop-blur">
          Cape Mode Engaged
        </p>
        <h1 className="max-w-4xl text-4xl font-black leading-tight drop-shadow md:text-6xl">
          Mario is flying high above the clouds
        </h1>
        <p className="max-w-2xl text-lg text-white/85 md:text-xl">
          Catch the breeze, dodge the floating islands, and feel the rush of the
          open sky. The adventure is just getting started!
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#"
            className="group flex items-center gap-3 rounded-full bg-red-500 px-7 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-red-400"
          >
            <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
            Press Start
          </a>
          <span className="text-sm font-medium text-white/70">
            Glide time: Infinite • Coins collected: 999
          </span>
        </div>
      </section>

      <div className="floating-island floating-island-left" />
      <div className="floating-island floating-island-right" />
    </main>
  );
}
