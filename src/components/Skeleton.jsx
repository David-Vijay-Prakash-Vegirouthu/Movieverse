import React from "react";

export function MovieCardSkeleton() {
  return (
    <div className="card overflow-hidden animate-pulse">
      {/* Poster placeholder */}
      <div className="aspect-[2/3] bg-neutral-200 shimmer-box" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-neutral-200 rounded-full shimmer-box w-4/5" />
        <div className="h-3 bg-neutral-200 rounded-full shimmer-box w-2/5" />
        <div className="flex gap-2">
          <div className="h-5 w-14 bg-neutral-200 rounded-full shimmer-box" />
          <div className="h-5 w-14 bg-neutral-200 rounded-full shimmer-box" />
        </div>
        <div className="h-9 bg-neutral-200 rounded-xl shimmer-box mt-2" />
      </div>
    </div>
  );
}

export function SkeletonGrid({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
      {Array.from({ length: count }, (_, i) => (
        <MovieCardSkeleton key={i} />
      ))}
    </div>
  );
}
