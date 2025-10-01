import MainCard from "@/components/MainCard";
import { ICountry } from "@/interfaces";
import Image from "next/image";
import { PiAirplaneTiltFill } from "react-icons/pi";

const getData = async (): Promise<ICountry[]> => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch data");
    }

    return await res.json();
  } catch (error) {
    console.error("Error fetching countries:", error);
    return [];
  }
};

export default async function Page() {
  const data: ICountry[] = await getData();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50 to-blue-50">
      {/* Hero Header Section */}
      <div className="relative overflow-hidden h-[400] bg-gradient-to-r from-orange-300 via-amber-600 to-amber-700 py-16 px-6">
        <Image
          src={"/where-to-go.jpg"}
          alt="where to go"
          className="w-full absolute top-0 left-0"
          width={500}
          height={700}
        ></Image>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Discover Your Next Adventure
          </h1>
          <p className="text-xl text-amber-100 max-w-2xl mx-auto">
            Explore breathtaking destinations around the world
          </p>
          <div className="mt-6 flex items-center justify-center gap-2 text-white/90">
            <span className="text-2xl">
              <PiAirplaneTiltFill />
            </span>
            <span className="text-lg font-medium">
              {data.length} Destinations Waiting
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {data.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-block p-8 bg-white rounded-2xl shadow-lg">
              <div className="text-6xl mb-4">🗺️</div>
              <p className="text-gray-600 text-xl font-medium">
                No destinations found
              </p>
              <p className="text-gray-400 mt-2">
                Check back soon for new adventures!
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-12 flex items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-800">
                Popular Destinations
              </h2>
              {/* <div className="hidden md:flex items-center gap-2 text-gray-500">
                <span className="text-sm">Sort by:</span>
                <span className="text-sm font-medium text-amber-600">
                  Featured
                </span>
              </div> */}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {data.map((country: ICountry) => (
                <MainCard key={country.id} country={country} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
