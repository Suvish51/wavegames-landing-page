function GameInfo() {
  return (
    <div className="py-6 md:py-10 flex justify-center px-4  ">

      <div
        className="
        max-w-7xl
        w-full
        min-h-[220px]
        md:h-80
        bg-[#667299]/40
        backdrop-blur-md
        rounded-2xl
        p-6 md:p-10
        border border-orange-300
        flex flex-col
        justify-center
        "
      >

        {/* TITLE */}

        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4 md:mb-6">
          🎮 No downloads, No sign-ups - Just Click & Play!
        </h2>

        {/* TEXT */}

        <p className="text-white/70 text-sm md:text-md leading-relaxed mb-4 md:mb-5">
          WaveGames brings you the ultimate collection of free online games.
          No downloads, no installs — just instant fun. Choose from a wide
          range of games including action, puzzle, arcade, and adventure.
        </p>

        <p className="text-white/70 text-sm md:text-md leading-relaxed">
          Our games work directly in your browser on desktop, tablet,
          and mobile devices. All you need is an internet connection
          and you can start playing anytime, anywhere.
        </p>

      </div>

    </div>
  );
}

export default GameInfo;