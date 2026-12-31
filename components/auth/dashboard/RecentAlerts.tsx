import { TriangleAlert, ArrowDown } from "lucide-react";

const alerts = [
  {
    title: "Elevated risk: Station 03",
    description: "Soil pore pressure above 78% limit",
    type: "High",
  },
  {
    title: "Rainfall alert: Station 02",
    description: "Intense downpour recorded: 42 mm/24h",
    type: "Moderate",
  },
];

export default function RecentAlerts() {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5">

      {/* Heading */}
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-base font-bold text-gray-900">
          Recent Alerts
        </h2>

        <span className="h-2.5 w-2.5 rounded-full bg-pink-500" />
      </div>

      {/* Alert List */}
      <div className="space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.title}
            className="flex gap-3 rounded-lg border border-gray-100 p-3"
          >
            <div className="pt-1">
              {alert.type === "High" ? (
                <TriangleAlert
                  size={17}
                  className="text-pink-600"
                />
              ) : (
                <ArrowDown
                  size={17}
                  className="text-amber-600"
                />
              )}
            </div>

            <div>
              <h3 className="text-xs font-semibold text-gray-900">
                {alert.title}
              </h3>

              <p className="mt-1 text-xs leading-5 text-gray-500">
                {alert.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* View All */}
      <div className="mt-5 text-right">
        <button className="text-xs font-semibold text-[#16805B] hover:underline">
          View All Alerts
        </button>
      </div>

    </section>
  );
}