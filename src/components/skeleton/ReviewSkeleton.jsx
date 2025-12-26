export function ReviewSkeleton() {
  return (
    <div className="bg-white border rounded-2xl p-6 shadow-sm animate-pulse">
      
      {/* Header */}
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="w-14 h-14 rounded-full bg-gray-300"></div>

        {/* User Info */}
        <div className="flex-1 space-y-2">
          <div className="h-4 w-36 bg-gray-300 rounded"></div>
          <div className="h-3 w-24 bg-gray-200 rounded"></div>
        </div>

        {/* Rating */}
        <div className="h-7 w-14 bg-gray-200 rounded-full"></div>
      </div>

      {/* Review Text */}
      <div className="mt-4 space-y-2">
        <div className="h-3 w-full bg-gray-200 rounded"></div>
        <div className="h-3 w-11/12 bg-gray-200 rounded"></div>
        <div className="h-3 w-4/5 bg-gray-200 rounded"></div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-5">
        <div className="h-8 w-20 bg-gray-300 rounded-full"></div>
        <div className="h-3 w-24 bg-gray-200 rounded"></div>
      </div>
    </div>
  );
}
