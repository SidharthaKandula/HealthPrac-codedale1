import bgImage from "../assets/681a308e538799ec583b2a02_side_image.avif"; // replace with your image path

export default function FerritinCard() {
  return (
    <div className="relative w-[380px] h-[640px] rounded-xl overflow-hidden">
      
      {/* Background Image */}
      <img
        src={bgImage}
        alt="Ferritin"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Top Content */}
      <div className="absolute top-6 left-6 right-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-6xl font-semibold">74</span>
              <span className="text-sm opacity-80">ng/mL</span>
            </div>

            <p className="text-lg font-medium mt-1">Ferritin</p>
            <p className="text-sm opacity-70">Serum Ferritin</p>
          </div>

          {/* Progress bars */}
          <div className="flex gap-1 mt-2">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className="w-2 h-4 rounded-sm bg-white/80"
              />
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="mt-6 border-t border-white/40" />
      </div>

      {/* Bottom Text */}
      <div className="absolute bottom-6 left-6 right-6 text-white">
        <p className="text-sm leading-relaxed opacity-90">
          Reflects how much usable iron your body has stored —
          affecting energy, concentration, and thyroid function.
        </p>
      </div>
    </div>
  );
}
