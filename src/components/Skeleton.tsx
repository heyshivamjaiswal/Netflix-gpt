interface SkeletonProps {
  className?: string;
}

function Skeleton({ className = "" }: SkeletonProps) {
  return <div className={`shimmer rounded-md ${className}`} />;
}

export default Skeleton;
