
"use client";

import React from "react";
import dynamic from "next/dynamic";

const StarRatings = dynamic(() => import("react-star-ratings"), { ssr: false }) as React.ComponentType<{ rating: number; starRatedColor?: string; numberOfStars?: number; name?: string; starDimension?: string; starSpacing?: string; starEmptyColor?: string; svgIconViewBox?: string }>;

interface RatingProps {
    rating: number;
}

const StarsRating: React.FC<RatingProps> = ({ rating }) => (
    <div style={{ display: "flex", alignItems: "center" }}>
        {StarRatings ? (
            <StarRatings
                rating={rating / 2}
                starRatedColor="gold"
                numberOfStars={5}
                name="rating"
                starDimension="20px"
                starSpacing="2px"
                starEmptyColor="#ccc"
                svgIconViewBox="0 0 52 52"
            />
        ) : null}
    </div>
);

export default StarsRating;
