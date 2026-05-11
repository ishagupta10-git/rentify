export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row">
        
        <div>
          <h2 className="text-xl font-bold">
            Rentify
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Find homes. Explore communities.
          </p>
        </div>

        <div className="flex gap-6 text-sm text-slate-500">
          <button>About</button>
          <button>Explore</button>
          <button>Contact</button>
        </div>
      </div>
    </footer>
  );
}
