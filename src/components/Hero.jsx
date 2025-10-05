export default function Hero() {
  return (
    <section className="bg-[#F4F6F9] py-16">
      <div className="max-w-7xl mx-auto px-6 lg:flex lg:items-center lg:gap-12">
        
        {/* Left Text Section */}
        <div className="lg:w-1/2 space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0B2545] leading-tight">
            Your Gateway to <span className="text-[#D4AF37]">Premium Spaces</span> Across Burundi
          </h1>
          <p className="text-lg text-gray-600 max-w-lg">
            IbiBanzaMarket connects property owners with businesses looking for the perfect space from city centers to local markets, we make renting easy and professional.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-[#D4AF37] text-[#0B2545] px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
              Get Started
            </button>
            <button className="border border-[#0B2545] text-[#0B2545] px-6 py-3 rounded-lg font-semibold hover:bg-[#0B2545] hover:text-white transition">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="lg:w-1/2 mt-10 lg:mt-0">
          <img
            src="/hero-office.jpg"
            alt="Hero Illustration"
            className="rounded-2xl shadow-lg object-cover w-full h-[400px]"
          />
        </div>
      </div>
    </section>
  );
}
