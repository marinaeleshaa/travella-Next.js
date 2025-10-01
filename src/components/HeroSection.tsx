import TextType from "@/React Bits Components/TypeText";
import { PiAirplaneTiltFill } from "react-icons/pi";
import Image from "next/image";
import React from "react";
import { FaLocationDot } from "react-icons/fa6";
import { BsCalendar2DateFill } from "react-icons/bs";
import Link from "next/link";

const HeroSection = () => {
  return (
    <div>
      <section className="max-w-[70%] m-auto grid grid-cols-1 lg:grid-cols-2 gap-8 pt-10  relative">
        {/* left side */}
        <div className="pt-16">
          <p className="text-amber-600 text-2xl flex items-center">
            <PiAirplaneTiltFill className="text-5xl" />
            Explore the world ____
          </p>
          <div className="capitalize text-7xl my-5 ">
            <TextType
              text={[
                "Discover breathtaking destinations",
                "Plan your next unforgettable journey",
                "Explore the beauty of the world",
                "Find hidden gems across the globe",
                "Adventure starts here",
                "Travel. Explore. Experience.",
              ]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor={true}
              cursorCharacter="|"
              textColors={["#000000"]}
            />
          </div>
          <p className="text-gray-500">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quae,
            quisquam adipisci perspiciatis sapiente labore provident.
          </p>
        </div>

        {/* right section - Creative Grid */}
        <div className="relative h-[600px] pt-10">
          {/* img 1 - Large top left */}
          <div className="absolute top-0 left-0 w-[55%] h-[48%] overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 z-10">
            <Image
              src={"/hero1.jpg"}
              alt="hero1"
              width={600}
              height={400}
              className="w-full h-full object-cover"
            />
          </div>

          {/* img 2 - Tall right side */}
          <div className="absolute top-0 right-0 w-[42%] h-[70%] overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 z-20">
            <Image
              src={"/hero2.jpg"}
              alt="hero2"
              width={600}
              height={400}
              className="w-full h-full object-cover"
            />
          </div>

          {/* img 3 - Bottom left, overlapping */}
          <div className="absolute bottom-0 left-[8%] w-[48%] h-[45%] overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 z-30">
            <Image
              src={"/hero3.jpg"}
              alt="hero3"
              width={600}
              height={400}
              className="w-full h-full object-cover"
            />
          </div>

          {/* img 4 - Small accent bottom right */}
          <div className="absolute bottom-[5%] right-[5%] w-[35%] h-[28%] overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 z-40">
            <Image
              src={"/hero4.jpg"}
              alt="hero4"
              width={600}
              height={400}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        {/* flying div */}
        <div className="  lg:absolute rounded-xl shadow-xl z-[9999]   bottom-0 xl:bottom-20 flex flex-col md:flex-row items-center bg-white">
          <div className="flex  p-4 items-center gap-4 ">
            <div className="rounded-full bg-amber-50 p-2 ">
              <FaLocationDot className="text-2xl text-amber-600" />
            </div>
            <div className="lg:border-r lg:border-gray-400 pe-5">
              <p className="font-bold text-2xl">Location</p>
              <p className=" text-sm text-gray-500">Where are you going?</p>
            </div>
          </div>
          <div className="flex  p-4 items-center gap-4 ">
            <div className="rounded-full bg-amber-50 p-2 ">
              <BsCalendar2DateFill className="text-2xl text-amber-600" />
            </div>
            <div className=" pe-5">
              <p className="font-bold text-2xl">Select Date</p>
              <p className=" text-sm text-gray-500">19 Aug</p>
            </div>
          </div>
          <div className="p-4">
            <Link
              href={"/whereToGo"}
              className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-medium px-6 py-2 rounded-lg transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
