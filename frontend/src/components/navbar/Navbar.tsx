export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        
        {/* Logo */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Rentify
          </h1>
        </div>

        {/* Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <button className="text-sm font-medium text-slate-600 hover:text-black">
            Explore
          </button>

          <button className="text-sm font-medium text-slate-600 hover:text-black">
            Societies
          </button>

          <button className="text-sm font-medium text-slate-600 hover:text-black">
            About
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium transition hover:bg-slate-100">
            Login
          </button>

          <button className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800">
            Add Property
          </button>
        </div>
      </div>
    </nav>
  );
}