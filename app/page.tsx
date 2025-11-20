import MotivationCard from "./components/MotivationCard";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <div className="max-w-3xl text-center">
        <p className="font-display text-sm uppercase tracking-[0.6em] text-sunrise-500">
          ShaktiFlow Motivator
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-slate-900 md:text-5xl">
          Ignite the tribe with disciplined, yogic fire.
        </h1>
        <p className="mt-4 text-base text-slate-600 md:text-lg">
          Crafted by Sheryl for her community circles. Each pulse blends modern energy with ancient yogic roots. Copy, share, and keep the flow unstoppable.
        </p>
      </div>

      <div className="mt-10 w-full max-w-3xl">
        <MotivationCard />
      </div>

      <footer className="mt-12 text-xs uppercase tracking-[0.4em] text-slate-400">
        Daily Tapas · Consistent Practice · Radiant Hearts
      </footer>
    </main>
  );
}
