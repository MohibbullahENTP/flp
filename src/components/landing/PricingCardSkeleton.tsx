import { Skeleton } from "@/components/ui/skeleton";

const PricingCardSkeleton = ({ highlighted = false }: { highlighted?: boolean }) => {
  return (
    <div
      className={`relative glass-card p-5 md:p-6 flex flex-col ${
        highlighted ? "border-primary/50 scale-[1.02] md:scale-105" : ""
      }`}
    >
      {/* Badge skeleton */}
      <div className="absolute -top-3 right-4">
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>

      {highlighted && (
        <div className="absolute -top-3 left-4">
          <Skeleton className="h-6 w-28 rounded-full" />
        </div>
      )}

      {/* Plan Header */}
      <div className="text-center mb-4 mt-4 space-y-2">
        <Skeleton className="h-5 w-16 mx-auto rounded-full" />
        <Skeleton className="h-7 w-24 mx-auto" />
      </div>

      {/* Price Block */}
      <div className="text-center p-4 rounded-xl bg-secondary/50 border border-border mb-4 space-y-2">
        <div className="flex items-center justify-center gap-2">
          <Skeleton className="h-4 w-12" />
          <Skeleton className="h-4 w-16" />
        </div>
        <div className="flex items-center justify-center gap-2">
          <Skeleton className="h-4 w-10" />
          <Skeleton className="h-10 w-24" />
        </div>
        <Skeleton className="h-4 w-20 mx-auto" />
      </div>

      {/* Best For */}
      <div className="text-center mb-4 space-y-1">
        <Skeleton className="h-3 w-16 mx-auto" />
        <Skeleton className="h-4 w-48 mx-auto" />
      </div>

      {/* Features */}
      <div className="flex-grow space-y-3 mb-4">
        <Skeleton className="h-3 w-24" />
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-start gap-2">
            <Skeleton className="h-4 w-4 rounded-full flex-shrink-0" />
            <Skeleton className="h-4 flex-1" />
          </div>
        ))}
      </div>

      {/* Free Management */}
      <div className="p-3 rounded-lg bg-accent/10 border border-accent/20 mb-3 space-y-2">
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-4 rounded-full" />
          <Skeleton className="h-4 w-40" />
        </div>
        <Skeleton className="h-3 w-32 ml-6" />
      </div>

      {/* Bonuses */}
      <div className="space-y-2 mb-4">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-10 w-full rounded-lg" />
        <Skeleton className="h-10 w-full rounded-lg" />
      </div>

      {/* CTA Button */}
      <Skeleton className="h-11 w-full rounded-lg" />
    </div>
  );
};

export default PricingCardSkeleton;
