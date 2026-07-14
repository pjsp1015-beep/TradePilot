import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: ReactNode;
}

export default function StatCard({
  title,
  value,
  change,
  icon,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-slate-500 text-sm">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {value}
          </h2>

          <p className="text-green-600 text-sm mt-2">
            {change}
          </p>
        </div>

        <div className="bg-blue-100 p-4 rounded-xl">
          {icon}
        </div>

      </div>

    </div>
  );
}