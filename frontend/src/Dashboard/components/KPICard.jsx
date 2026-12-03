import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function KPICard({ title, value, icon: Icon, trend, trendUp, color = "indigo" }) {
  const colorMap = {
    indigo:  { bg: "bg-indigo-100 dark:bg-indigo-900/30",  text: "text-indigo-600 dark:text-indigo-400"  },
    emerald: { bg: "bg-emerald-100 dark:bg-emerald-900/30", text: "text-emerald-600 dark:text-emerald-400" },
    amber:   { bg: "bg-amber-100 dark:bg-amber-900/30",    text: "text-amber-600 dark:text-amber-400"    },
    violet:  { bg: "bg-violet-100 dark:bg-violet-900/30",  text: "text-violet-600 dark:text-violet-400"  },
  };
  const c = colorMap[color] || colorMap.indigo;

  return (
    <div className="card p-5 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">{title}</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
        </div>
        <div className={`flex items-center justify-center w-10 h-10 rounded-xl ${c.bg}`}>
          <Icon size={20} className={c.text} />
        </div>
      </div>
      {trend && (
        <div className="mt-3 flex items-center gap-1">
          {trendUp
            ? <TrendingUp size={13} className="text-emerald-500" />
            : <TrendingDown size={13} className="text-red-500" />
          }
          <span className={`text-xs font-medium ${trendUp ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>{trend}</span>
          <span className="text-xs text-slate-400 dark:text-slate-500">vs last month</span>
        </div>
      )}
    </div>
  );
}

