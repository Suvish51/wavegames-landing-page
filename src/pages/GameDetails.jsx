import { useParams } from "react-router-dom";
import games from "../data/games";

function GameDetail() {
  const { name } = useParams();

  const game = games.find((g) => g.name === name);

  if (!game) {
    return <div className="text-white text-center py-40">Game Not Found</div>;
  }

  return (
    <div className="px-4 sm:px-8 md:px-16 py-16 max-md:py-7">

      {/* MAIN GRID */}

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

        {/* PHONE FRAME */}

        <div className="flex justify-center">

          <div
            className="
            relative
            w-[260px]
            h-[520px]
            sm:w-[300px]
            sm:h-[600px]
            md:w-[320px]
            md:h-[640px]
            bg-black
            rounded-[40px]
            border-[10px] border-[#111827]
            shadow-[0_40px_80px_rgba(0,0,0,0.6)]
            overflow-hidden
            "
          >

            <iframe
              src={game.url}
              title={game.title}
              className="w-full h-full"
            />

          </div>

        </div>

        {/* RIGHT SIDE CONTENT */}

        <div className="flex flex-col gap-10 items-center justify-center  lg:items-start">

          {/* GAME INFO CARD */}

          <div
            className="
            bg-white/10
            backdrop-blur-lg
            border border-orange-500
            rounded-2xl
            p-6 md:p-8
            shadow-[0_0_40px_rgba(255,107,74,0.25)]
            w-full
            max-w-xl
            transition
            hover:scale-105
            "
          >

            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6">
              {game.title}
            </h1>

            <div className="flex flex-wrap gap-3 mb-6">

              <span className="bg-[#ff6b4a] px-4 py-1 rounded-full text-white text-sm">
                Featured
              </span>

              <span className="bg-[#667299] px-4 py-1 rounded-full text-white text-sm">
                Arcade
              </span>

            </div>

            <p className="text-white/80 leading-relaxed mb-8 text-sm md:text-base">
              {game.description}
            </p>

            <div className="grid grid-cols-3 gap-4 md:gap-6 text-white/80">

              <div>
                <p className="text-xs md:text-sm text-white/60">Players Today</p>
                <p className="text-base md:text-lg font-semibold">1,250</p>
              </div>

              <div>
                <p className="text-xs md:text-sm text-white/60">Rating</p>
                <p className="text-orange-400">★★★★☆</p>
              </div>

              <div>
                <p className="text-xs md:text-sm text-white/60">Category</p>
                <p className="font-semibold">Arcade</p>
              </div>

            </div>

          </div>

          {/* PREMIUM CTA CARD */}

          <div className="flex justify-center w-full">

            <div
              className="
              bg-white/10
              backdrop-blur-lg
              border border-orange-500
              rounded-3xl
              p-10
              shadow-[0_0_40px_rgba(255,107,74,0.25)]
              text-center
              max-w-md
              lg:mr-24
              w-full
              transition
              hover:scale-105
              "
            >

              <h3 className="text-xl md:text-2xl font-semibold text-white mb-4">
                Discover Amazing Games
              </h3>

              <p className="text-white/70 text-sm md:text-base mb-6">
                Explore more exciting games and start playing instantly.
              </p>

              <button
                onClick={() =>
                  window.scrollTo({ top: 900, behavior: "smooth" })
                }
                className="
                bg-[#ff6b4a]
                px-6
                py-3
                rounded-lg
                text-white
                font-medium
                hover:bg-[#ff7a5c]
                transition
                "
              >
                Explore Now
              </button>

            </div>

          </div>

        </div>

      </div>


      {/* EXPLORE MORE GAMES */}

      <div className="mt-20 md:mt-28">

        <h2 className="text-2xl md:text-3xl text-white font-bold mb-10">
          Explore More Games
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">

          {games.map((g) => (

            <div
              key={g.id}
              className="
              bg-[#667299]
              rounded-xl
              overflow-hidden
              cursor-pointer
              hover:scale-105
              transition
              shadow-lg
              "
            >

              <img
                src={g.image}
                className="w-full h-[150px] md:h-[180px] object-cover"
              />

              <div className="p-3 md:p-4">
                <p className="text-white text-sm font-semibold">
                  {g.title}
                </p>
              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default GameDetail;