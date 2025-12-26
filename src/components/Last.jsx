import React from 'react'
const Last = () => {
  return (
    <>
      <footer className="bg-black text-white px-8 pt-10 ">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-1 pb-30">
        <div>
          <h2 className="text-xl font-normal">MyHealthPrac</h2>
        </div>
        <div className="lg:col-span-2">
          <h3 className="block font-normal mb-2">Be the first to know</h3>
          <p className="block text-sm text-white/60 mb-3">
            We’ll send you only what matters — no noise, no spam.
          </p>
          <div className="flex items-center gap-2 lg:w-sm">
            <input type="email" placeholder="Enter e-mail address" className="flex-1 rounded-full border border-white/30 bg-transparent px-3 py-3 text-sm outline-none placeholder:text-white/40"/>
            <button className="rounded-full border border-white px-3 py-3 text-sm hover:bg-white hover:text-black transition">
              Ok
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10">
          <div>
            <p className="text-sm text-white/50 mb-4 mt-2">Information</p>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white/70 cursor-pointer">What's included</li>
              <li className="hover:text-white/70 cursor-pointer">Health conditions</li>
              <li className="hover:text-white/70 cursor-pointer">For you</li>
              <li className="hover:text-white/70 cursor-pointer">For professionals</li>
              <li className="hover:text-white/70 cursor-pointer mb-4">FAQ</li>
            </ul>
          <div>
              <p className="text-sm text-white/50 mb-2">Contact</p>
              <p className="text-sm">info@myhealthprac.com</p>
            </div>
            </div>
          <div>
            <p className="text-sm text-white/50 mb-4 mt-2">Social Media</p>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white/70 cursor-pointer">Instagram</li>
              <li className="hover:text-white/70 cursor-pointer">LinkedIn</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 lg:mt-20 pt-6 lg:pb-10 flex flex-col md:flex-row items-center justify-between text-sm text-white/50 gap-4">
        <p>© 2025. MyHealthPrac. All Rights Reserved.</p>
        <div className="flex lg:gap-6 gap-2 text-white">
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Cookie Policy</span>
        </div>
        <p>
          Website by{" "}
          <span className="underline cursor-pointer text-white ">
            Artemii Lebedev
          </span>
        </p>
      </div>
    </footer>
    </>
  )
}

export default Last
