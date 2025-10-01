import MainCard from "@/components/MainCard";
import { ICountry, ITouristPlace } from "@/interfaces";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PiAirplaneTiltFill } from "react-icons/pi";

// ✅ Generate static paths for all countries
export async function generateStaticParams() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API}`);

    if (!res.ok) {
      return [];
    }

    const countries: ICountry[] = await res.json();
    return countries;
    // .map((c) => ({
    //   CountryId: c.id,
    // }));
  } catch (error) {
    console.error("Error generating static params:", error);
    return [];
  }
}

// ✅ Get country by ID
async function getCountryById(id: string): Promise<ICountry | null> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API}/${id}`, {
      cache: "force-cache",
    });

    if (!res.ok) {
      return null;
    }

    return await res.json();
  } catch (error) {
    console.error("Error fetching country:", error);
    return null;
  }
}

export default async function Page({
  params,
}: {
  params: { CountryId: string };
}) {
  const country = await getCountryById(params.CountryId);

  if (!country) {
    notFound();
  }

  const touristPlaces = country.tourist_places || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50 to-blue-50">
      {/* Hero Header Section */}
      <div className="relative overflow-hidden h-[500px] w-full">
        {/* Background Image */}
        <Image
          src={country.img || "/where-to-go.jpg"}
          alt={country.name}
          fill
          priority
          className="object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30"></div>

        {/* Hero Content */}
        <div className="relative h-full flex flex-col items-center justify-center px-6">
          <div className="max-w-7xl mx-auto text-center">
            {/* Back Button */}
            <div className="mb-6">
              {/* Title */}
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-2xl">
                {country.name}
              </h1>

              {/* Description */}
              {country.description && (
                <p className="text-xl md:text-2xl text-amber-100 max-w-3xl mx-auto mb-6 drop-shadow-lg">
                  {country.description}
                </p>
              )}

              {/* Stats */}
              <div className="flex items-center justify-center gap-6 text-white/90">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                  <PiAirplaneTiltFill className="text-2xl" />
                  <span className="font-semibold">
                    {touristPlaces.length} Places
                  </span>
                </div>
                <Link
                  href="/whereToGo"
                  className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-white/30 transition-all duration-300 border border-white/30"
                >
                  <span>←</span>
                  <span>Back to Destinations</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-center mb-3">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 via-amber-600 to-amber-700">
              Discover Amazing Places
            </span>
          </h2>
          <p className="text-center text-gray-600 text-lg">
            Explore the most beautiful tourist destinations in {country.name}
          </p>
        </div>

        {/* Tourist Places Grid */}
        {touristPlaces.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-block p-8 bg-white rounded-2xl shadow-lg">
              <div className="text-6xl mb-4">🗺️</div>
              <p className="text-gray-600 text-xl font-medium">
                No tourist places found for {country.name}
              </p>
              <p className="text-gray-400 mt-2">
                Check back soon for new destinations!
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {touristPlaces.map((place: ITouristPlace) => (
              <MainCard key={place.id} place={place} countryId={country.id} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
