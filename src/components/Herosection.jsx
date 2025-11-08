export default function HeroSection() {
  return (
    <section
      id="hero"
      className="bg-[#FFF7ED] min-h-screen flex justify-center items-center px-6 py-16"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Section (Logo + Mandala) */}
        <div className="flex justify-center lg:justify-start relative">
          <div className="relative">
            <img
              src="/assets/mandala.png"
              alt="Mandala Design"
              className="w-[280px] sm:w-[360px] md:w-[460px] opacity-70"
            />

            <h1
              className="absolute inset-0 flex items-center justify-center text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-gray-800"
              style={{ fontFamily: "Playfair Display, serif", fontWeight: 600 }}
            >
              <span
                className="text-[#F97316] mr-2 italic"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                V
              </span>
              Films
            </h1>
          </div>
        </div>

        {/* Right Section (Text Content) */}
        <div className="text-center lg:text-left">
          <p
            className="text-2xl sm:text-3xl md:text-4xl mb-4 leading-snug"
            style={{ fontFamily: "Allura, cursive", color: "#0F2B46" }}
          >
            Varnan is where stories find their voice and form
          </p>

          <p
            className="text-[#F97316] text-lg md:text-xl mb-6 tracking-wide"
            style={{ fontFamily: "Marcellus, serif" }}
          >
            Films . Brands . Art
          </p>

          <p
            className="text-gray-600 text-sm md:text-base leading-relaxed max-w-xl"
            style={{ fontFamily: "Prata, serif" }}
          >
            Since 2008, V’s been telling stories — stories of people,
            their journeys, and the places that shape them. Some begin in
            polished boardrooms, others in humble village squares. But every
            story starts the same way: by listening with intuition.
            <br /><br />
            V believes it takes trust, patience, and an eye for the unseen
            to capture what truly matters. V doesn’t just tell stories — V
            honors them.
          </p>
        </div>

      </div>
    </section>
  );
}
