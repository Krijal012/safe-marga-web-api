import DashboardSidebar from "@/components/auth/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/auth/dashboard/DashboardHeader";
import DistrictSelector from "@/components/auth/dashboard/DistrictSelector";
import OverviewCards from "@/components/auth/dashboard/OverviewCards";
import RiskMapSection from "@/components/auth/dashboard/RiskMapSection";
import CorridorStations from "@/components/auth/dashboard/CorridorStations";
import EnvironmentalConditions from "@/components/auth/dashboard/EnvironmentalConditions";
import RainfallTrendChart from "@/components/auth/dashboard/RainfallTrendChart";
import RecentAlerts from "@/components/auth/dashboard/RecentAlerts";

export default function DashboardPage() {
  return (
    <main className="flex min-h-screen bg-[#F8FAFC]">
      <DashboardSidebar />

      <section className="flex-1">
        <DashboardHeader />

        <div className="space-y-6 p-6">
          <DistrictSelector />

          <OverviewCards />

          <RiskMapSection />

          <CorridorStations />

          <EnvironmentalConditions />

           {/* Rainfall Trend and Recent Alerts */}
           <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

           {/* Rainfall Trend - 2/3 width */}
           <div className="lg:col-span-2">
               <RainfallTrendChart />
           </div>

           {/* Recent Alerts - 1/3 width */}
           <div className="lg:col-span-1">
               <RecentAlerts />
           </div>

           </div>
           </div>
      </section>
    </main>
  );
}