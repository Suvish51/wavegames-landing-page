import { useState } from "react";

function FAQSection() {
  const [open, setOpen] = useState(null);

  const faqs = [
    {
      q: "Can I play games without downloading anything?",
      a: "Yes. All games run directly in your browser without any download.",
    },
    {
      q: "Are games really free to play?",
      a: "Yes, all games on WaveGames are completely free to play.",
    },
    {
      q: "Do I need to create an account?",
      a: "No account is required. Just choose a game and start playing instantly.",
    },
    {
      q: "Is it safe to play games online?",
      a: "Yes. Our platform ensures a secure and safe gaming experience.",
    },
  ];

  return (
    <div className="py-12 md:py-16 px-4 md:px-10 flex justify-center">

      {/* MAIN CONTAINER */}

      <div
        className="
        w-full
        max-w-7xl
        bg-[#667299]/40
        backdrop-blur-md
        border border-orange-400
        rounded-2xl
        p-6 md:p-10
        "
      >

        {/* HEADING */}

        <h2 className="text-2xl md:text-4xl font-bold text-white mb-8 md:mb-10 flex items-center gap-3">
          ❓ FAQs
        </h2>

        {/* FAQ LIST */}

        <div className="space-y-4 md:space-y-6">

          {faqs.map((item, index) => (
            <div
              key={index}
              onClick={() => setOpen(open === index ? null : index)}
              className="
              bg-[#667299]
              border border-white/10
              rounded-xl
              p-4 md:p-5
              cursor-pointer
              transition
              hover:bg-[#6f7fb3]
              "
            >

              {/* QUESTION */}

              <div className="flex justify-between items-center gap-4">

                <p className="text-white text-sm md:text-base font-medium">
                  {item.q}
                </p>

                <span className="text-[#ff6b4a] text-lg md:text-xl font-bold">
                  {open === index ? "−" : "+"}
                </span>

              </div>

              {/* ANSWER */}

              {open === index && (
                <p className="text-white/80 mt-3 md:mt-4 text-xs md:text-sm leading-relaxed">
                  {item.a}
                </p>
              )}

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default FAQSection;