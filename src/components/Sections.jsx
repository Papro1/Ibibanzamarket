const sections = [
  {
    img: "/section1.jpg",
    title: "Find Your Perfect Space",
    description:
      "Browse listings across Burundi, from city hubs to local markets, with detailed information and clear images.",
  },
  {
    img: "/section2.jpg",
    title: "List Your Property Easily",
    description:
      "Showcase your property to thousands of potential clients with just a few clicks.",
  },
  {
    img: "/section3.jpg",
    title: "Connect Directly",
    description:
      "Chat directly with property owners or clients to arrange visits and close deals faster.",
  },
];

export default function Sections() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0B2545] mb-14">
          How <span className="text-3xl md:text-4xl font-bold text-[#0B2545] mb-14">IbiBanza<span className="text-3xl md:text-4xl font-bold text-[#0B2545] mb-14 text-[#D4AF37]">Market</span> </span> Works
        </h2>

        {/* Grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={section.img}
                  alt={section.title}
                  className="w-full h-60 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#0B2545] relative mb-4">
                  {section.title}
                  <span className="absolute left-0 bottom-0 w-16 h-1 bg-[#D4AF37] rounded-full"></span>
                </h3>
                <p className="text-gray-600">{section.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
