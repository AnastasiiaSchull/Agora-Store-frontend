import React from "react";
import "@/styles/star-rating.css";

type StarRatingProps = {
  rating: number;
};

export default function StarRating({ rating }: StarRatingProps) {
  const percentage = (100 * rating) / 5;

  return (
    <div className="star-rating-wrapper">
      <div className="rating-value">{rating.toFixed(1)}</div>
      <div className="star-rating">
        <div className="star-rating-bg">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="star">★</span>
          ))}
        </div>
        <div className="star-rating-fill" style={{ width: `${percentage}%` }}>
          {[...Array(5)].map((_, i) => (
            <span key={i} className="star">★</span>
          ))}
        </div>
      </div>
    </div>
  );
}

