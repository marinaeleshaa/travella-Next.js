import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ICountry, ITouristPlace } from "@/interfaces";

interface IProps {
  country?: ICountry;
  place?: ITouristPlace;
  countryId?: string;
}

const MainCard = ({ country, place, countryId }: IProps) => {
  if (!country && !place) {
    return (
      <div className="rounded-2xl shadow-lg overflow-hidden bg-white border border-gray-100 w-full">
        <div className="w-full h-64 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
          <span className="text-gray-400 text-lg">📷 No image</span>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-semibold text-gray-400">
            No data available
          </h3>
        </div>
      </div>
    );
  }

  const href = country
    ? `/whereToGo/${country.id}`
    : `/whereToGo/${countryId}/${place?.id}`;

  const imageSrc = country?.img || place?.img || "/images/fallback.jpg";
  const name = country?.name || place?.name || "Unknown";
  const description = country?.description || place?.description;

  return (
    <Link
      href={href}
      className="group flex flex-col w-full rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-amber-200"
    >
      {/* Image Container with Overlay */}
      <div className="relative w-full h-64 overflow-hidden flex-shrink-0">
        <Image
          src={imageSrc}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent opacity-60 group-hover:opacity-10 transition-opacity duration-500"></div>
        
        {/* Floating Badge */}
        <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
          ✨ Featured
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-2xl font-bold text-gray-800 group-hover:text-orange-500 transition-colors duration-300 flex-1">
            {name}
          </h3>
          <span className="text-2xl group-hover:translate-x-1 transition-transform duration-300 flex-shrink-0 ml-2">
            →
          </span>
        </div>

        {description && (
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mb-4">
            {description}
          </p>
        )}

        {/* Action Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
          <span className="text-amber-600 text-sm font-medium group-hover:text-amber-700 transition-colors">
            {place ? "View Details" : "Explore Destination"}
          </span>
          <div className="flex gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 group-hover:bg-amber-600 transition-colors"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-amber-600 group-hover:bg-amber-900 transition-colors delay-75"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 group-hover:bg-amber-600 transition-colors delay-150"></div>
          </div>
        </div>
      </div>

      {/* Hover Effect Accent Line */}
      <div className="h-1 bg-gradient-to-r from-amber-400 via-amber-700 to-amber-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left flex-shrink-0"></div>
    </Link>
  );
};

export default MainCard;