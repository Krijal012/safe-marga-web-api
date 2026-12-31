"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

const districts = [
    "Kathmandu",
    "Lalitpur",
    "Bhaktapur",
    "Dolakha",
    "Sindhupalchowk",
    "Rasuwa",
];

export default function DistrictSelector() {
  const [selectedDistrict, setSelectedDistrict] = useState("Kathmandu");

  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="relative flex min-h-[75px] w-full items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-3">

      {/* District Information */}
      <div className="flex items-center gap-3">
        <MapPin
          size={22}
          className="text-[#16805B]"
        />

        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-lg font-bold text-gray-900">
            {selectedDistrict}
          </h2>

          <span className="text-base text-gray-400">,</span>

          <p className="text-base text-gray-600">
            Central Himalayan Slope Sector
          </p>
        </div>
      </div>

      {/* Change District Button */}
      <button
        type="button"
        onClick={() => setShowDropdown(!showDropdown)}
        className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-base font-semibold text-gray-700 transition hover:bg-gray-50"
      >
        Change District
      </button>

      {/* District Dropdown */}
      {showDropdown && (
        <div className="absolute right-5 top-full z-10 mt-2 w-48 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
          {districts.map((district) => (
            <button
              key={district}
              type="button"
              onClick={() => {
                setSelectedDistrict(district);
                setShowDropdown(false);
              }}
              className={`block w-full px-4 py-2.5 text-left text-sm hover:bg-green-50 ${
                selectedDistrict === district
                  ? "bg-green-50 font-semibold text-[#163D2B]"
                  : "text-gray-700"
              }`}
            >
              {district}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}