import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

import StatCard from "@/components/dashboard/StatCard";
import SalesChart from "@/components/dashboard/SalesChart";
import RecentOrders from "@/components/dashboard/RecentOrders";
import AIAssistant from "@/components/dashboard/AIAssistant";

import {
  IndianRupee,
  ShoppingCart,
  Users,
  TrendingUp,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-slate-100">

      <Sidebar />

      <div className="flex-1">

        <Topbar />

        <main className="p-8">

          <h1 className="text-5xl font-bold text-slate-800">
            Dashboard
          </h1>

          <p className="text-slate-500 mt-3 mb-8 text-xl">
            Welcome to TradePilot AI Business OS
          </p>

          {/* Stats */}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

            <StatCard
              title="Revenue"
              value="₹12,45,600"
              change="+18.4% this month"
              icon={<IndianRupee size={42} />}
            />

            <StatCard
              title="Orders"
              value="1,248"
              change="+9.2% this month"
              icon={<ShoppingCart size={42} />}
            />

            <StatCard
              title="Customers"
              value="4,862"
              change="+14.7% this month"
              icon={<Users size={42} />}
            />

            <StatCard
              title="Profit"
              value="₹3,86,450"
              change="+11.9% this month"
              icon={<TrendingUp size={42} />}
            />

          </div>

          {/* Chart + AI */}

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">

            <div className="xl:col-span-2">
              <SalesChart />
            </div>

            <AIAssistant />

          </div>

          {/* Orders */}

          <div className="mt-8">

            <RecentOrders />

          </div>

        </main>

      </div>

    </div>
  );
}