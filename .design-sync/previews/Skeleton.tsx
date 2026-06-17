import { Skeleton, SkeletonCard } from "dos-tazas-design-system";

export const Lines = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 10, width: 240 }}>
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-2/3" />
    <Skeleton className="h-4 w-1/2" />
  </div>
);

export const Card = () => (
  <div style={{ width: 280 }}>
    <SkeletonCard />
  </div>
);
