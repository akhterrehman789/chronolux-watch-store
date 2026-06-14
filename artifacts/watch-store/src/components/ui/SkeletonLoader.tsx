import React from 'react';

interface SkeletonProps {
  className?: string;
}

const Skeleton = ({ className = '' }: SkeletonProps) => {
  return (
    <div className={`skeleton rounded-md ${className}`} />
  );
};

export const ProductCardSkeleton = () => {
  return (
    <div className="border border-border rounded-lg p-4 bg-card">
      <Skeleton className="w-full aspect-square mb-4" />
      <Skeleton className="h-4 w-1/3 mb-2" />
      <Skeleton className="h-5 w-3/4 mb-3" />
      <Skeleton className="h-4 w-1/2 mb-4" />
      <div className="flex justify-between items-center">
        <Skeleton className="h-6 w-1/3" />
        <Skeleton className="h-8 w-8 rounded-full" />
      </div>
    </div>
  );
};

export const CategoryCardSkeleton = () => {
  return (
    <div className="relative overflow-hidden rounded-lg">
      <Skeleton className="w-full aspect-[4/5]" />
    </div>
  );
};

export default Skeleton;
