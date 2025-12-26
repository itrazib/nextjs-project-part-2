import { ReviewSkeleton } from "@/components/skeleton/ReviewSkeleton";
import React from "react";

const ReviewLoading = () => {
  return <div className="grid grid-cols-4 gap-5">
    {
        [...Array(12)].map((_, index) => <ReviewSkeleton key={index}></ReviewSkeleton>)
    }
    </div>;
};

export default ReviewLoading;
