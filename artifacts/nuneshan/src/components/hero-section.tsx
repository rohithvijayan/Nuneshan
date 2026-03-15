export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/hero-image.webp')",
        }}
      />

      <div
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.60)" }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center bottom, rgba(180,30,0,0.25) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center w-full max-w-5xl mx-auto">
        <h1
          className="font-black leading-snug text-white drop-shadow-2xl"
          style={{
            fontFamily: "'Noto Sans Malayalam', sans-serif",
            fontSize: "clamp(1.8rem, 5vw, 4rem)",
            fontWeight: 900,
            textShadow:
              "0 4px 24px rgba(0,0,0,0.8), 0 2px 8px rgba(0,0,0,0.9)",
            letterSpacing: "0.01em",
            lineHeight: 1.45,
          }}
        >
          സത്യം ചെരുപ്പ് ഇടുമ്പോൾ നുണേശൻ ലോകം കറങ്ങും
        </h1>

        <div
          className="mt-3 h-1 w-32 rounded-full mx-auto"
          style={{
            background:
              "linear-gradient(90deg, #ff4500 0%, #ff8c00 50%, #ffd000 100%)",
          }}
        />
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(0deg, rgba(17,17,17,1) 0%, transparent 100%)",
        }}
      />
    </section>
  );
}
