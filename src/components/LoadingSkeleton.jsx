const LoadingSkeleton = () => {
  return (
    <div className="border rounded-lg p-4 w-85 animate-pulse">
      <div className="bg-gray-300 h-32 w-full rounded-md mb-4"></div>
      <div className="h-6 bg-gray-300 rounded mb-2"></div>
      <div className="h-4 bg-gray-300 rounded mb-2 w-1/2"></div>
      <div className="flex space-x-2 mt-4">
        <div className="h-8 bg-gray-300 rounded w-1/2"></div>
        <div className="h-8 bg-gray-300 rounded w-1/2"></div>
      </div>
    </div>
  );
};

export default LoadingSkeleton;
