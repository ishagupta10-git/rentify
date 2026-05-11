import SearchBar from "./SearchBar";

export default function HeroSection() {
  return (
    <section className="flex min-h-[90vh] flex-col items-center justify-center px-6 text-center">
      
      <div className="max-w-5xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-500">
          Smart Rental Platform
        </p>

        <h1 className="text-5xl font-bold leading-tight tracking-tight text-slate-900 md:text-7xl">
          Find more than a house —
          find your community
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Discover rentals, explore societies,
          connect with owners, and choose places
          where you actually want to live.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          
          <button className="rounded-xl bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800">
            Explore Properties
          </button>

          <button className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-medium transition hover:bg-slate-100">
            List Your Property
          </button>
        </div>
        <SearchBar />
      </div>
    </section>
  );
}