const ProductSkeleton = () => {
  return (
    <div className="animate-pulse bg-slate-800/50 rounded-2xl border border-slate-700/50 p-5">
      {/* Image */}
      <div className="h-52 w-full rounded-xl bg-slate-700 mb-4"></div>

      {/* Title */}
      <div className="h-4 bg-slate-700 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-slate-700 rounded w-1/2 mb-4"></div>

      {/* Rating */}
      <div className="h-3 bg-slate-700 rounded w-24 mb-4"></div>

      {/* Price */}
      <div className="h-8 bg-slate-700 rounded w-28 mb-4"></div>

      {/* Buttons */}
      <div className="flex gap-2">
        <div className="h-12 flex-1 rounded-xl bg-slate-700"></div>
        <div className="h-12 w-12 rounded-xl bg-slate-700"></div>
      </div>
    </div>
  );
};

export default ProductSkeleton;