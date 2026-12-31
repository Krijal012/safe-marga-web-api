import {
  CloudRain,
  Sun,
  ArrowLeftRight,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";

const conditions = [
  {
    title: "Rainfall",
    value: "42 mm",
    icon: CloudRain,
  },
  {
    title: "Moisture",
    value: "68%",
    icon: Sun,
  },
  {
    title: "Movement",
    value: "2.1 mm",
    icon: ArrowLeftRight,
  },
  {
    title: "Temp.",
    value: "24°C",
    icon: ChartNoAxesColumnIncreasing,
  },
];

export default function EnvironmentalConditions() {
  return (
    <section>
      {/* Heading */}
      <h2 className="mb-4 text-base font-bold text-gray-900">
        Environmental Conditions
      </h2>

      {/* Condition Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {conditions.map((condition) => {
          const Icon = condition.icon;

          return (
            <div
              key={condition.title}
              className="rounded-xl border border-gray-200 bg-white px-4 py-3"
            >
              <div className="flex items-center gap-2">
                <Icon size={15} className="text-[#16805B]" />

                <p className="text-xs text-gray-500">
                  {condition.title}
                </p>
              </div>

              <h3 className="mt-2 text-2xl font-bold text-gray-900">
                {condition.value}
              </h3>
            </div>
          );
        })}
      </div>
    </section>
  );
}