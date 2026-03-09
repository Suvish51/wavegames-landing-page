function Footer() {
  return (
    <div className="bg-[#4c5c91] px-6 md:px-20 py-12 md:py-14">

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 md:gap-20 lg:gap-40 md:ml-10 lg:ml-32 max-md:text-center">

        {/* LOGO + ABOUT */}

        <div>

          <div className="text-2xl font-bold tracking-widest">
            <span className="text-[#ff6b4a]">WAVE</span>
            <span className="text-white">GAMES</span>
          </div>

          <br />

          <p className="text-white/70 text-sm max-w-sm">
            Play free online games instantly. No downloads,
            no sign-ups. Just click and enjoy gaming anytime.
          </p>

        </div>

        {/* LINKS */}

        <div  >

          <h3 className="text-white font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2 text-white/70 text-sm">
            <li>Home</li>
            <li>Games</li>
            <li>Live Streams</li>
          </ul>

        </div>

        {/* LEGAL */}

        <div>

          <h3 className="text-white font-semibold mb-4">
            Legal
          </h3>

          <ul className="space-y-2 text-white/70 text-sm">
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>

        </div>

      </div>

      {/* BOTTOM */}

      <div className="border-t border-white/20 mt-10 pt-6 text-center text-white/60 text-sm">
        © 2026 WaveGames. All Rights Reserved.
      </div>

    </div>
  );
}

export default Footer;