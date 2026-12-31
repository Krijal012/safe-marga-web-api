import {
  Activity,
  MapPin,
  TriangleAlert,
  ShieldCheck,
} from "lucide-react";

const overviewData = [
  {
    title: "Monitoring Stations",
    value: "24",
    description: "Across monitored areas",
    icon: Activity,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-100",
  },
  {
    title: "High Risk Zones",
    value: "08",
    description: "Require close monitoring",
    icon: MapPin,
    iconColor: "text-red-600",
    iconBg: "bg-red-100",
  },
  {
    title: "Active Alerts",
    value: "05",
    description: "Currently active warnings",
    icon: TriangleAlert,
    iconColor: "text-orange-600",
    iconBg: "bg-orange-100",
  },
  {
    title: "Safe Locations",
    value: "16",
    description: "Currently low risk",
    icon: ShieldCheck,
    iconColor: "text-green-600",
    iconBg: "bg-green-100",
  },
];

export default function OverviewCards() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {overviewData.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-xl border border-gray-200 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                {item.title}
              </p>

              <div className={`rounded-lg p-2 ${item.iconBg}`}>
                <Icon size={21} className={item.iconColor} />
              </div>
            </div>

            <h2 className="mt-4 text-3xl font-bold text-gray-900">
              {item.value}
            </h2>

            <p className="mt-2 text-xs text-gray-500">
              {item.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}