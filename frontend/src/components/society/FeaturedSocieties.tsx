import SocietyCard from "./SocietyCard";

export default function FeaturedSocieties() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      
      <div className="mb-10">
        <h2 className="text-4xl font-bold tracking-tight">
          Explore Popular Societies
        </h2>

        <p className="mt-3 text-slate-600">
          Discover communities with great reviews,
          active residents, and quality living.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <SocietyCard />
        <SocietyCard />
        <SocietyCard />
      </div>
    </section>
  );
}