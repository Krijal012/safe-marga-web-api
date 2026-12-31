import Image from "next/image";

export default function RiskMapSection() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">

      {/* Section Heading */}
      <div className="mb-4">
        <h2 className="text-lg font-bold text-gray-900">
          Risk Map Overview
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Live hazard and monitoring station overview
        </p>
      </div>

      {/* Map Image */}
      <div className="relative h-[350px] w-full overflow-hidden rounded-xl">
        <Image
          src="/images/risk-map.png"
          alt="Sindhupalchowk GIS telemetry map showing monitoring stations and risk levels"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Map Description */}
      <p className="mt-3 text-xs text-gray-500">
        Note: Map and station information are illustrative dummy data.
      </p>

    </div>
  );
}