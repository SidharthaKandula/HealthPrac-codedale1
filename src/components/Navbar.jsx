import { useState, useEffect } from "react";
import { ArrowUpRight, Dot } from "lucide-react";
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = 650;
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > heroHeight);
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);
  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 font-inter text-xs transition-all duration-300 ${scrolled ? "bg-[#e6e6e6] text-black" : "bg-transparent text-white"} ${showNavbar ? "translate-y-0" : "-translate-y-full"}`}>
        <div className="mx-5">
          <div className="flex items-center justify-between py-3">
            <div className="font-semibold text-lg">MyHealthPrac</div>
            <ul className="hidden md:flex items-center gap-3 text-sm ml-auto mr-20 font-semibold">
              <li>What's included</li>
              <li className="before:content-['•'] before:mx-2">Health conditions</li>
              <li className="before:content-['•'] before:mx-2">For you</li>
              <li className="before:content-['•'] before:mx-2">For professionals</li>
              <li className="before:content-['•'] before:mx-2">FAQ</li>
            </ul>
            <button className="hidden sm:flex items-center gap-4 rounded-full bg-black text-white hover:bg-black/80 transition text-xs">
              <span className="px-5 py-3">Join Waitlist</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-black">
                <ArrowUpRight size={16} />
              </span>
            </button>
            <button onClick={() => setOpen(true)} className="flex sm:hidden items-center lg:gap-2">
              <span className="text-sm font-medium">Menu</span>
              <Dot size={46} />
            </button>
          </div>
        </div>
      </nav>
      {open && (
        <div className="fixed inset-0 z-[100] bg-[#1c1c1c] text-white px-5 py-3 overflow-y-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-xl font-semibold">MyHealthPrac</h1>
            <button onClick={() => setOpen(false)} className="flex items-center text-sm lg:gap-2 sm:gap-0">
              Close <Dot size={46} />
            </button>
          </div>
          <p className="text-white/50 text-sm mb-2 border-b border-dashed border-white/20 ">Discover</p>
          <div className="space-y-6 text-2xl font-medium">
            {[
              "How it Works",
              "What's Included",
              "About Platform",
              "Quick Answers",
              "Secure Your Spot",
            ].map((item) => (
              <div key={item} className="border-b border-dashed border-white/20 pb-2">
                {item}
              </div>
            ))}
          </div>
          <button className="mt-8 w-full flex items-center justify-between rounded-full bg-white text-black text-sm font-medium">
            <div className="px-6 py-4 ">
            Join Waitlist
            </div>
            <div className="p-1">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
              <div className="p-1">
              <ArrowUpRight size={18} />
              </div>
            </span>
            </div>
          </button>
          <div className="mt-10">
            <p className="text-white/50 text-sm mb-2">Contact</p>
            <p className="font-medium">info@myhealthprac.com</p>
          </div>
          <div className="mt-10">
            <p className="text-white/50 text-sm mb-2">Social Media</p>
            <p className="font-medium">Instagram</p>
            <p className="font-medium">LinkedIn</p>
          </div>
          <div className="fixed bottom-5 right-5">
            <button className="rounded-full bg-black px-6 py-3 text-sm font-medium text-white shadow-lg">
              Join our referral program
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
