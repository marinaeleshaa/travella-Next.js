import HeroSection from "@/components/HeroSection";

// by default ssg
export default function Home() {
  return (
    // <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen  pb-20 gap-16  mt-[250px]">
    <div className="bg-gradient-to-br from-slate-50 via-amber-50 to-blue-50">
      {/* <h1 className="text-amber-600 text-5xl animate-pulse font-semibold capitalize">
        Welcome to your dream journey
      </h1> */}
      {/* <Carousel /> */}
      <HeroSection />
    </div>
  );
}
