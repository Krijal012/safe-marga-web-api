import { MapPin, ArrowRight } from "lucide-react";

const stations = [
  {
    name: "Sindhupalchowk",
    location: "KM 64+200",
    risk: "High",
    status: "Online",
  },
  {
    name: "Kavrepalanchowk",
    location: "Dhulikhel Sector",
    risk: "Moderate",
    status: "Online",
  },
  {
    name: "Dhulikhel",
    location: "Ridge Station",
    risk: "Low",
    status: "Online",
  },
  {
    name: "Dolakha",
    location: "Tama Koshi",
    risk: "High",
    status: "Online",
  },
  {
    name: "Sindhuli",
    location: "Khurkot Pass",
    risk: "No Data",
    status: "Offline",
  },
];

export default function CorridorStations() {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-4">

      {/* Heading */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MapPin size={19} className="text-[#16805B]" />

          <h2 className="text-base font-bold text-gray-900">
            Monitored Corridor Stations
          </h2>

          <span className="rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-600">
            5 Monitored
          </span>
        </div>

        <button className="flex items-center gap-1 text-xs font-semibold text-[#16805B] hover:underline">
          View All Locations (5)
          <ArrowRight size={14} />
        </button>
      </div>

      {/* Station Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {stations.map((station) => (
          <div
            key={station.name}
            className="rounded-xl border border-gray-200 bg-white p-3"
          >
            <h3 className="truncate text-sm font-bold text-gray-900">
              {station.name}
            </h3>

            <p className="mt-1 text-xs text-gray-400">
              {station.location}
            </p>

            <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2">
              <span
                className={`rounded-md px-2 py-1 text-xs font-semibold ${
                  station.risk === "High"
                    ? "bg-red-50 text-red-600"
                    : station.risk === "Moderate"
                    ? "bg-amber-50 text-amber-700"
                    : station.risk === "Low"
                    ? "bg-green-50 text-green-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {station.risk}
              </span>

              <span
                className={`text-xs ${
                  station.status === "Online"
                    ? "text-green-700"
                    : "text-gray-400"
                }`}
              >
                {station.status}
              </span>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}