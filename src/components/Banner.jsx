import { useState, useEffect } from "react";

// Banner data
const banners = [
  {
    img: "/banner1.jpg",
    title: "Find the Perfect Space for Your Business",
    btnText: "Explore Now",
  },
  {
    img: "/banner2.jpg",
    title: "List Your Property and Get Clients Fast",
    btnText: "Get Started",
  },
  {
    img: "/banner3.jpg",
    title: "From City Centers to Local Markets",
    btnText: "Browse Listings",
  },
  {
    img: "/banner4.jpg",
    title: "Secure Your Shop or Boutique Easily",
    btnText: "See Offers",
  },
  {
    img: "/banner5.jpg",
    title: "Connecting Property Owners and Clients",
    btnText: "Join Us Today",
  },
];

export default function Banner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[500px] overflow-hidden">
      {banners.map((banner, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background image */}
          <img
            src={banner.img}
            alt={`Banner ${index + 1}`}
            className="w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-6">
            <h2 className="text-3xl md:text-5xl font-bold text-white max-w-3xl">
              {banner.title}
            </h2>
            <button className="mt-6 bg-[#D4AF37] text-[#0B2545] px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
              {banner.btnText}
            </button>
          </div>
        </div>
      ))}

      {/* Slide indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        {banners.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full cursor-pointer transition ${
              index === currentIndex ? "bg-[#D4AF37]" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
