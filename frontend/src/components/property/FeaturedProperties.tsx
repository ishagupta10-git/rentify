import PropertyCard from "./PropertyCard";

export default function FeaturedProperties() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      
      <div className="mb-10">
        <h2 className="text-4xl font-bold tracking-tight">
          Featured Properties
        </h2>

        <p className="mt-3 text-slate-600">
          Explore trending rentals in top societies.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <PropertyCard />
        <PropertyCard />
        <PropertyCard />
      </div>
    </section>
  );
}