import { MapPin } from "lucide-react";

export default function PropertyCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg">
      
      {/* Image */}
      <div className="h-56 w-full bg-slate-200" />

      {/* Content */}
      <div className="p-5">
        
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-semibold">
              Modern 2BHK Apartment
            </h3>

            <div className="mt-2 flex items-center gap-1 text-sm text-slate-500">
              <MapPin size={16} />
              Noida Sector 62
            </div>
          </div>

          <span className="text-lg font-bold">
            ₹18k
          </span>
        </div>

        {/* Amenities */}
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs">
            Parking
          </span>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs">
            WiFi
          </span>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs">
            Furnished
          </span>
        </div>

        {/* Society */}
        <div className="mt-5 rounded-xl bg-slate-50 p-3">
          <p className="text-sm font-medium">
            Green Valley Society
          </p>

          <p className="mt-1 text-xs text-slate-500">
            4.5 ★ • Safe & Family Friendly
          </p>
        </div>
      </div>
    </div>
  );
}