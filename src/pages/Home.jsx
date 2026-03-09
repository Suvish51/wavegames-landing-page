import { motion } from "framer-motion";
import GameSection from "../components/GameSection";
import GameInfo from "../components/GameInfo";
import FAQSection from "../components/FAQSection";
// import Footer from "../components/Footer";

function Home() {
  return (
    <>
      {/* HERO SECTION */}

      <div
        className="
        relative
        w-full
        min-h-screen
        flex
        items-center
        justify-center
        "
      >

        {/* BACKGROUND DOODLE IMAGES */}

        <div className="absolute inset-0 pointer-events-none">

          <img
            src="/Gmobile.svg"
            className="absolute bottom-32 left-10 md:left-20 w-20 md:w-28 opacity-10 brightness-0 invert"
          />

          <img
            src="/rocket.svg"
            className="absolute top-20 md:top-32 right-6 md:right-12 w-32 md:w-48 opacity-10 brightness-0 invert"
          />

          <img
            src="/gamekey.svg"
            className="absolute top-60 md:top-72 left-1/2 w-24 md:w-36 opacity-10 rotate-12 brightness-0 invert"
          />

        </div>


        {/* HERO CONTENT */}

        <div
          className="
          grid
          md:grid-cols-2
          w-full
          items-center
          px-6
          md:px-20
          gap-10
          "
        >

          {/* LEFT SIDE */}

          <div className="relative md:left-20 bottom-16">

            <p className="text-orange-500 text-lg md:text-3xl tracking-widest mb-4">
              CREATIVE STUDIO
            </p>

            <h1 className="text-4xl md:text-7xl font-extrabold text-white leading-tight mb-6">
              POWERFULLY <br /> INTUITIVE
            </h1>

            <p className="text-white/80 text-base max-md:text-2xl md:text-2xl max-w-xl">
              Build stunning visuals, edit with precision, and bring your ideas
              to life with our next-generation creative platform.
            </p>

          </div>


          {/* RIGHT SIDE */}

          <div className="flex justify-center  relative bottom-36 max-md:bottom-10 lg:bottom-8">

            <motion.img
              src="/boy_image.png"
              alt="3D Character"
              animate={{
                y: [0, -25, 0],
                rotate: [0, 2, -2, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
              
              drop-shadow-[0_40px_80px_rgba(0,0,0,0.45)]
              
              sm:w-[450px]
              md:w-[500px]
              lg:w-[500px]
              object-contain
            
              
             
              "
            />

          </div>

        </div>

      </div>


      {/* GAME SECTION */}

      <GameSection />


      {/* INFO SECTION */}

      <GameInfo />


      {/* FAQ */}

      <FAQSection />

      {/* <Footer /> */}

    </>
  );
}

export default Home;