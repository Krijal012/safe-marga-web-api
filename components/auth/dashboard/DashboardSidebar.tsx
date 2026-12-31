import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard,
  Map,
  MapPin,
  TriangleAlert,
  Settings,
} from "lucide-react";

const sidebarItems = [
  { title: "Overview", icon: LayoutDashboard, href: "/dashboard#overview" },
  { title: "Risk Map", icon: Map, href: "/dashboard#risk-map" },
  { title: "Locations", icon: MapPin, href: "/dashboard#locations" },
  { title: "Alerts", icon: TriangleAlert, href: "/dashboard#alerts" },
  { title: "Settings", icon: Settings, href: "/dashboard#settings" },
];

export default function DashboardSidebar() {
  return (
    <aside className="flex min-h-full w-56 shrink-0 flex-col border-r border-gray-200 bg-white">

      {/* Logo */}
      <div className="flex h-16 shrink-0 items-center gap-3 border-b px-5">
        <Image
          src="/images/logo.png"
          alt="SafeMarga Logo"
          width={35}
          height={35}
        />

        <h1 className="text-xl font-bold text-[#163D2B]">
          SafeMarga
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 px-4 py-6">
        {sidebarItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium ${
                index === 0
                  ? "bg-[#145A43] text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Icon size={20} />
              {item.title}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Text */}
      <div className="mt-auto border-t px-5 py-5 text-xs text-gray-400">
        National Hazard Warning System
      </div>

    </aside>
  );
}