"use client";
import { useState } from "react";
import Image from "next/image";
import { Heart, Star } from "lucide-react";

export default function ReviewCard({ review, currentUserEmail }) {
  const [likes, setLikes] = useState(review.likes || []);

  const isLiked = likes.includes(currentUserEmail);

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes.filter(email => email !== currentUserEmail));
    } else {
      setLikes([...likes, currentUserEmail]);
    }
  };

  return (
    <div className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300">
      
      {/* Header */}
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="relative w-14 h-14">
          {/* <img
            src={review.photo}
            alt={review.user}
            fill
            className="rounded-full object-cover ring-2 ring-orange-400"
          /> */}
          <Image
          src={review.photo}
            alt={review.user}
            
            className="rounded-full object-cover ring-2 ring-orange-400"
            width={50}
            height={50}
          />
        </div>

        {/* User Info */}
        <div className="flex-1">
          <h3 className="font-semibold text-gray-800 text-lg">
            {review.user}
          </h3>
          <p className="text-sm text-gray-500">
            {new Date(review.date).toLocaleDateString()}
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 bg-orange-50 px-3 py-1 rounded-full">
          <Star size={16} className="fill-orange-400 text-orange-400" />
          <span className="text-sm font-semibold text-orange-600">
            {review.rating}.0
          </span>
        </div>
      </div>

      {/* Review */}
      <p className="text-gray-700 mt-4 leading-relaxed">
        {review.review}
      </p>

      {/* Actions */}
      <div className="flex items-center justify-between mt-5">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium border transition
            ${
              isLiked
                ? "bg-red-50 text-red-600 border-red-200"
                : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-red-50 hover:text-red-500"
            }
          `}
        >
          <Heart
            size={16}
            className={isLiked ? "fill-red-500 text-red-500" : ""}
          />
          {likes.length}
        </button>

        <span className="text-xs text-gray-400">
          Verified Customer
        </span>
      </div>
    </div>
  );
}
