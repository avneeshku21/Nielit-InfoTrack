import React from "react";

function SingleSkeleton() {
  return (
    <div className="card overflow-hidden animate-pulse">
      <div className="bg-slate-200 dark:bg-slate-700 h-44 w-full" />
      <div className="p-4 space-y-3">
        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full w-1/4" />
        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-full w-3/4" />
        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded-full w-1/2" />
        <div className="flex gap-2 pt-1">
          <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded-lg flex-1" />
          <div className="h-7 bg-slate-200 dark:bg-slate-700 rounded-lg w-7" />
        </div>
      </div>
    </div>
  );
}

export default function SkeletonCard({ count = 6 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => <SingleSkeleton key={i} />)}
    </>
  );
}

