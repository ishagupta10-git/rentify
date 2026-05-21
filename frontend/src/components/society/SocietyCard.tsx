import { Building2, MapPin, Star } from "lucide-react";

export default function SocietyCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
      
      {/* Image */}
      <div className="h-48 bg-slate-300" />

      {/* Content */}
      <div className="p-5">
        
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-semibold">
              Green Valley Society
            </h3>

            <div className="mt-2 flex items-center gap-1 text-sm text-slate-500">
              <MapPin size={16} />
              Noida Sector 62
            </div>
          </div>

          <div className="flex items-center gap-1 rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium">
            <Star size={14} />
            4.5
          </div>
        </div>

        {/* Stats */}
        <div className="mt-5 flex items-center gap-6 text-sm text-slate-600">
          
          <div className="flex items-center gap-2">
            <Building2 size={16} />
            24 Listings
          </div>

          <div>
            Safe & Family Friendly
          </div>
        </div>

        {/* Description */}
        <p className="mt-5 text-sm leading-6 text-slate-500">
          Modern residential society with parks,
          security, nearby metro access,
          and active community engagement.
        </p>

        {/* Button */}
        <button className="mt-6 w-full rounded-xl bg-black py-3 text-sm font-medium text-white transition hover:bg-slate-800">
          Explore Society
        </button>
      </div>
    </div>
  );
}