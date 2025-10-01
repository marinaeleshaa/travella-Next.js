import { ICountry, ITouristPlace } from "@/interfaces";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaLocationDot } from "react-icons/fa6";
import { MdOutlineContactSupport } from "react-icons/md";
import { PiAirplaneTiltFill } from "react-icons/pi";

// ✅ Generate static paths for all places in all countries
export async function generateStaticParams() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API}`);

    if (!res.ok) {
      return [];
    }

    const countries: ICountry[] = await res.json();

    const paths = countries.flatMap((country) =>
      (country.tourist_places || []).map((place) => ({
        CountryId: country.id,
        PlaceId: place.id,
      }))
    );

    return paths;
  } catch (error) {
    console.error("Error generating static params:", error);
    return [];
  }
}

// ✅ Get place by ID
async function getPlaceById(countryId: string, placeId: string) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API}/${countryId}`, {
      cache: "force-cache",
    });

    if (!res.ok) return null;

    const country: ICountry = await res.json();
    const place = (country.tourist_places || []).find((p) => p.id === placeId);

    if (!place) return null;

    return {
      place,
      country,
    };
  } catch (error) {
    console.error("Error fetching place:", error);
    return null;
  }
}

export default async function Page({
  params,
}: {
  params: { CountryId: string; PlaceId: string };
}) {
  const data = await getPlaceById(params.CountryId, params.PlaceId);

  if (!data) {
    notFound();
  }

  const { place, country } = data;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50 to-blue-50">
      {/* Hero Section with Image */}
      <div className="relative w-full h-[70vh] overflow-hidden">
        <Image
          src={place.img || "/images/fallback.jpg"}
          alt={place.name}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

        {/* Hero Content */}
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-7xl mx-auto px-6 pb-16 w-full">
            {/* Breadcrumb Badges */}
            <div className="flex flex-wrap gap-3 mb-6">
              <Link
                href={`/whereToGo/${country.id}`}
                className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-white/30 transition-all duration-300 border border-white/30"
              >
                ← Back to Destinations
              </Link>
              <span className="bg-amber-700/90 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-semibold border border-blue-400/50">
                {country.name}
              </span>
              <span className="bg-amber-500/90 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-semibold border border-amber-400/50">
                {place.city}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-2xl">
              {place.name}
            </h1>

            {/* Featured Badge */}
            <div className="inline-flex items-center gap-2 bg-amber-500 text-white px-5 py-2 rounded-full text-sm font-semibold shadow-xl">
              <span>✨</span>
              <span>Featured Destination</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Content - Description */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description Card */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                {/* <span className="text-4xl">📖</span> */}
                <span>About This Destination</span>
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                {place.description ||
                  "No description available for this place."}
              </p>

              <div className="bg-gradient-to-r from-blue-50 to-amber-50 rounded-xl p-6 border border-blue-100">
                <p className="text-gray-700 leading-relaxed">
                  Discover the beauty and culture of{" "}
                  <span className="font-semibold text-blue-900">
                    {place.name}
                  </span>{" "}
                  located in{" "}
                  <span className="font-semibold text-amber-700">
                    {place.city}
                  </span>
                  , {country.name}. This amazing tourist destination offers
                  unique experiences and unforgettable memories that will stay
                  with you forever.
                </p>
              </div>
            </div>

            {/* Highlights Section */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <span className="text-4xl">⭐</span>
                <span>Why Visit Here?</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-4 rounded-xl bg-blue-50 border border-blue-100">
                  <span className="text-2xl">🎯</span>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">
                      Authentic Experience
                    </h3>
                    <p className="text-sm text-gray-600">
                      Immerse yourself in local culture
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-100">
                  <span className="text-2xl">📸</span>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">
                      Picture Perfect
                    </h3>
                    <p className="text-sm text-gray-600">
                      Stunning views and memories
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 rounded-xl bg-green-50 border border-green-100">
                  <span className="text-2xl">🗺️</span>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">
                      Easy to Explore
                    </h3>
                    <p className="text-sm text-gray-600">
                      Well-connected location
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 rounded-xl bg-purple-50 border border-purple-100">
                  <span className="text-2xl">🎉</span>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">
                      Year-Round Fun
                    </h3>
                    <p className="text-sm text-gray-600">
                      Activities for all seasons
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-6">
              {/* Booking Card */}
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-amber-200">
                <div className="bg-gradient-to-r from-orange-400 via-amber-600 to-amber-700 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">Ready to Explore?</h3>
                  <p className="text-blue-100 text-sm">
                    Book your journey today!
                  </p>
                </div>

                <div className="p-6 space-y-6">
                  {/* Price Section */}
                  <div className="text-center pb-6 border-b border-gray-200">
                    <div className="text-gray-500 text-sm mb-2">
                      Starting from
                    </div>
                    <div className="text-4xl font-bold text-gray-800">$299</div>
                    <div className="text-gray-500 text-sm mt-1">per person</div>
                  </div>

                  {/* Features */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-gray-700">
                      <span className="text-green-500">✓</span>
                      <span className="text-sm">Expert local guides</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <span className="text-green-500">✓</span>
                      <span className="text-sm">Flexible cancellation</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <span className="text-green-500">✓</span>
                      <span className="text-sm">24/7 customer support</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <span className="text-green-500">✓</span>
                      <span className="text-sm">Best price guarantee</span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link
                    href={`/reserve?place=${place.id}&country=${params.CountryId}`}
                    className="block w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold py-4 px-6 rounded-xl text-center transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <span>
                        <PiAirplaneTiltFill />
                      </span>
                      <span>Reserve Your Journey</span>
                    </span>
                  </Link>

                  {/* Contact Option */}
                  <button className="w-full border-2 border-gray-300 hover:border-amber-600 text-gray-700 hover:text-amber-600 font-semibold py-3 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-3">
                    <span>
                      <MdOutlineContactSupport />
                    </span>
                    Contact Travel Agent
                  </button>
                </div>

                {/* Trust Badge */}
                <div className="bg-gradient-to-r from-blue-50 to-amber-50 p-4 text-center border-t border-gray-100">
                  <p className="text-xs text-gray-600 flex items-center justify-center gap-2">
                    <span>🔒</span>
                    <span>Secure booking · Trusted by 10,000+ travelers</span>
                  </p>
                </div>
              </div>

              {/* Location Info Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span><FaLocationDot />
</span>
                  <span>Location Details</span>
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Country:</span>
                    <span className="font-semibold text-gray-800">
                      {country.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">City:</span>
                    <span className="font-semibold text-gray-800">
                      {place.city}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Region:</span>
                    <span className="font-semibold text-gray-800">
                      {place.city}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
