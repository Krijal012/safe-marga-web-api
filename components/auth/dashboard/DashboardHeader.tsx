import Image from "next/image";
import { Bell } from "lucide-react";

export default function DashboardHeader() {
  return (
    <header className="flex items-center justify-between border-b bg-white px-8 py-5">

      {/* Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
          Dashboard Overview
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Environmental monitoring summary
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">

        {/* Notification */}
        <div className="relative cursor-pointer">
          <Bell size={22} className="text-gray-600" />

          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-red-500" />
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3">

          <span className="text-sm font-semibold text-gray-700">
            Krijal
          </span>

          <Image
            src="/images/profile/profile.jpg"
            alt="User Profile"
            width={30}
            height={30}
            className="rounded-full object-cover"
          />

        </div>

      </div>

    </header>
  );
}