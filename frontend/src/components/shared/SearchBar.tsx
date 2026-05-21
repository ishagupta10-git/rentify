import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <div className="mx-auto mt-10 flex w-full max-w-4xl flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:flex-row">
      
      {/* Location */}
      <input
        type="text"
        placeholder="Search by city or locality"
        className="flex-1 rounded-xl border border-slate-200 px-4 py-3 outline-none focus:ring-2 focus:ring-black"
      />

      {/* Budget */}
      <select className="rounded-xl border border-slate-200 px-4 py-3 outline-none">
        <option>Budget</option>
        <option>₹5k - ₹10k</option>
        <option>₹10k - ₹20k</option>
        <option>₹20k+</option>
      </select>

      {/* Property Type */}
      <select className="rounded-xl border border-slate-200 px-4 py-3 outline-none">
        <option>Property Type</option>
        <option>1 BHK</option>
        <option>2 BHK</option>
        <option>PG</option>
      </select>

      {/* Search Button */}
      <button className="flex items-center justify-center gap-2 rounded-xl bg-black px-6 py-3 text-white transition hover:bg-slate-800">
        <Search size={18} />
        Search
      </button>
    </div>
  );
}