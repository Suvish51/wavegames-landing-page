import { useState } from "react";
import { useNavigate } from "react-router-dom";
import games from "../data/games";

function GameSection() {
  const navigate = useNavigate();

  const [selectedGame, setSelectedGame] = useState(games[0]);

  return (
    <div className="w-full">

      {/* STRIP */}

      <div className="bg-[#717DA4] pt-16 md:pt-20 pb-14 relative md:h-[500px]">

        <div className="px-6 md:px-10 flex flex-col md:flex-row items-center justify-center gap-10 md:gap-28 relative mt-10">

          {/* BIG CARD */}

          <div
            className="
            relative
            md:bottom-56
            w-[260px]
            sm:w-[320px]
            md:w-[400px]
            h-[300px]
            sm:h-[360px]
            md:h-[460px]
            rounded-3xl
            overflow-hidden
            bg-[#e6d1bf]
            border-4 border-[#f76a43]
            "
          >
            <img
              src={selectedGame.image}
              className="w-full h-full object-cover"
            />
          </div>

          {/* TEXT */}

          <div className="relative md:bottom-52 max-w-lg break-words text-center md:text-left md:right-16">

            <h2 className="text-2xl md:text-3xl text-white font-semibold">
              {selectedGame.title}
            </h2>

            <p className="text-white/80 mt-3 text-sm md:text-base">
              {selectedGame.description}
            </p>

          </div>

          {/* PLAY BUTTON */}

          <button
            onClick={() => {
              if (selectedGame.type === "external") {
                window.open(selectedGame.url, "_blank");
              } else {
                navigate(`/game/${selectedGame.name}`);
              }
            }}
            className="
            mt-4
            md:absolute
            md:top-32
            bg-orange-500
            px-6
            py-2
            rounded-md
            text-white
            "
          >
            Play Game
          </button>

        </div>

        {/* INFO ROW */}

        <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 relative md:bottom-40 mt-12 md:mt-0">

          <div
            className="
            w-10 h-10
            bg-white/40
            rounded-lg
            flex items-center justify-center"
          >
            ◀
          </div>

          <div className="flex flex-col md:flex-row gap-10 md:gap-20 text-center">

            <div>
              <p className="text-white/60 text-lg md:text-xl">
                ESTIMATED TIME
              </p>

              <p className="text-white font-semibold">5 Minutes</p>
            </div>

            <div>
              <p className="text-white/60 text-lg md:text-xl">
                LEVEL
              </p>

              <p className="text-white font-semibold">Easy</p>
            </div>

            <div>
              <p className="text-white/60 text-lg md:text-xl">
                RATING
              </p>

              <p className="text-orange-400 text-lg">★★★★☆</p>
            </div>

          </div>

          <div
            className="
            w-10 h-10
            bg-white/40
            rounded-lg
            flex items-center justify-center"
          >
            ▶
          </div>

        </div>

      </div>


      {/* BOTTOM CARDS */}

      <div className="py-16 md:py-20">

        <div className="px-6 md:px-20 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-10">

          {games.map((game) => (

            <div
              key={game.id}
              onClick={() => {
                setSelectedGame(game);
                navigate(`/?game=${game.name}`);
              }}
              className={`
              w-full
              h-[180px]
              sm:h-[220px]
              md:h-[310px]
              rounded-xl
              bg-[#e6d1bf]
              cursor-pointer
              ${selectedGame.id === game.id ? "border-4 border-orange-400" : ""}
              `}
            >

              <img
                src={game.image}
                className="w-full h-full object-cover rounded-xl"
              />

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default GameSection;