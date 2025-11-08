import React from "react";

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#FFF7ED] text-gray-800 py-12 px-4 sm:py-16 sm:px-6 md:px-12 lg:px-20 relative overflow-hidden"
    >
      {/* --- Decorative Backgrounds --- */}
      <img
        src="/assets/libemandala.png"
        alt=""
        className="absolute top-0 left-0 w-24 sm:w-40 md:w-48 opacity-20 pointer-events-none select-none"
      />
      <img
        src="/assets/libemandala.png"
        alt=""
        className="absolute bottom-0 right-0 w-24 sm:w-40 md:w-48 opacity-20 rotate-180 pointer-events-none select-none"
      />

      {/* --- Top Heading Section --- */}
      <div className="max-w-6xl mx-auto text-center relative z-10">
        <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-[#F97316] mb-3 leading-tight">
          The storyboard reveals the breadth of our craft.
        </h2>

        <img
          src="/assets/line.png"
          alt=""
          className="mx-auto w-20 sm:w-28 md:w-36 mb-6 opacity-80"
        />

        <p className="text-gray-700 mb-12 max-w-2xl mx-auto text-xs sm:text-base md:text-lg leading-relaxed">
          Every frame tells a story. From concept to completion, our work spans film production,
          branding, and art curation — weaving together visual narratives that move and inspire.
        </p>

        {/* Service Cards */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-8 md:gap-10 mb-16">
          <div className="w-32 sm:w-44 md:w-52 transform hover:scale-105 transition duration-300">
            <div className="bg-white shadow-lg rounded-md overflow-hidden">
              <img src="/assets/fileproduction.png" className="w-full" alt="" />
              <p className="py-3 text-gray-800 font-medium text-xs sm:text-sm md:text-base text-center">
                Film Production
              </p>
            </div>
          </div>

          <div className="w-32 sm:w-44 md:w-52 transform hover:scale-105 transition duration-300">
            <div className="bg-white shadow-lg rounded-md border-2 md:border-4 border-dashed border-[#F97316] p-1 overflow-hidden">
              <img src="/assets/branding.png" className="w-full" alt="" />
              <p className="py-3 text-gray-800 font-medium text-xs sm:text-sm md:text-base text-center">
                Branding
              </p>
            </div>
          </div>

          <div className="w-32 sm:w-44 md:w-52 transform hover:scale-105 transition duration-300">
            <div className="bg-white shadow-lg rounded-md overflow-hidden">
              <img src="/assets/artculture.png" className="w-full" alt="" />
              <p className="py-3 text-gray-800 font-medium text-xs sm:text-sm md:text-base text-center">
                Art Curation
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* --- Detailed Sections --- */}
      <div className="max-w-6xl mx-auto relative z-10 space-y-20">

        {/* Film Production */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-12 items-center">
          <div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2">
              “Filmmaking is a chance to live many lifetimes.” – Robert Altman
            </h3>

            <img src="/assets/line.png" alt="" className="w-20 sm:w-24 mb-4 opacity-80" />

            <p className="mb-4 text-gray-700 text-xs sm:text-sm md:text-base leading-relaxed">
              Who says films are just an escape? We see them as a way to relive many lives.
            </p>

            <ul className="list-disc list-inside mb-6 text-gray-600 text-xs sm:text-sm md:text-base">
              <li>Documentaries</li>
              <li>Corporate Videos</li>
              <li>2D Animation Videos</li>
              <li>3D Animation Videos</li>
            </ul>

            <a href="#" className="text-[#F97316] font-medium hover:underline text-sm sm:text-base">
              Explore now →
            </a>
          </div>

          {/* Image hidden on mobile */}
          <div className="hidden md:flex justify-center">
            <img
              src="/assets/p1.png"
              className="rounded-lg shadow-md w-48 sm:w-64 md:w-80 lg:w-96"
              alt=""
            />
          </div>
        </div>

        {/* Branding */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-12 items-center">

          {/* Image hidden on mobile */}
          <div className="hidden md:flex justify-center md:order-2">
            <img
              src="/assets/p2.png"
              className="rounded-lg shadow-md w-48 sm:w-64 md:w-80 lg:w-96"
              alt=""
            />
          </div>

          <div className="md:order-1">
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2">
              “A brand is a voice, and a product is a souvenir.” – Lisa Gansky
            </h3>

            <img src="/assets/line.png" alt="" className="w-20 sm:w-24 mb-4 opacity-80" />

            <ul className="list-disc list-inside text-gray-600 text-xs sm:text-sm md:text-base mb-6">
              <li>Branding & Communication</li>
              <li>Market Mapping</li>
              <li>Content Management</li>
              <li>Social Media Management</li>
              <li>Rebranding</li>
            </ul>

            <a href="#" className="text-[#F97316] font-medium hover:underline text-sm sm:text-base">
              Explore now →
            </a>
          </div>
        </div>

        {/* Art Curation */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-12 items-center">
          <div>
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2">
              “We take art where it belongs, to the people.” – Vernita Verma
            </h3>

            <img src="/assets/line.png" alt="" className="w-20 sm:w-24 mb-4 opacity-80" />

            <ul className="list-disc list-inside text-gray-600 text-xs sm:text-sm md:text-base mb-6">
              <li>Art Festivals</li>
              <li>Live Performances</li>
              <li>Community Events</li>
              <li>Cultural Storytelling</li>
            </ul>

            <a href="#" className="text-[#F97316] font-medium hover:underline text-sm sm:text-base">
              Explore now →
            </a>
          </div>

          {/* Image hidden on mobile */}
          <div className="hidden md:flex justify-center">
            <img
              src="/assets/p3.png"
              className="rounded-lg shadow-md w-48 sm:w-64 md:w-80 lg:w-96"
              alt=""
            />
          </div>
        </div>
      </div>
    </section>
  );
}
