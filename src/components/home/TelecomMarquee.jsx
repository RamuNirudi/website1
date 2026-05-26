// src/components/home/TelecomMarquee.jsx

const telecomLogos = [
  {
    name: "Airtel",
    logo: "https://1000logos.net/wp-content/uploads/2023/06/Airtel-logo-768x432.png",
  },
  {
    name: "Jio",
    logo: "https://res.cloudinary.com/dejdlbimm/image/upload/v1778739284/Jio-Logo1_uy0dgp.png",
  },
  {
    name: "American",
    logo: "https://www.responsibilityreports.com/HostedData/CompanyLogos/NYSE_AMT.png",
  },
  {
    name: "Indus",
    logo: "https://res.cloudinary.com/dejdlbimm/image/upload/v1778738306/indus3_m1h8sm.png",
  },

  {
    name: "Eaton towers",
    logo: "https://res.cloudinary.com/dejdlbimm/image/upload/v1778737987/EatonTowers_me8q5g.png",
  },

  {
    name: "VI",
    logo: "https://res.cloudinary.com/dejdlbimm/image/upload/v1778746254/vi-1_ruywcq.png",
  },

  {
    name: "Zml infra",
    logo: "https://res.cloudinary.com/dejdlbimm/image/upload/v1778738927/ZNA-Infra_tdvfgy.png",
  },
  {
    name: "TCS",
    logo: "https://res.cloudinary.com/dejdlbimm/image/upload/v1778742245/tcs1_skrv6u.png",
  },
  {
    name: "Toshniwal",
    logo: "https://res.cloudinary.com/dejdlbimm/image/upload/v1778742725/images1_grrtsw.png",
  },
  {
    name: "Railways",
    logo: "https://res.cloudinary.com/dejdlbimm/image/upload/v1778743463/RailTel1_vs6phg.png",
  },
  {
    name: "Asend",
    logo: "https://res.cloudinary.com/dejdlbimm/image/upload/v1778743218/asend1_v1qcid.png",
  },
  {
    name: "Gangs",
    logo: "https://res.cloudinary.com/dejdlbimm/image/upload/v1778745969/gang1_kyge71.png",
  },
  {
    name: "Altius",
    logo: "https://res.cloudinary.com/dejdlbimm/image/upload/v1778746936/altes1_pqyq69.png",
  },
];

export default function TelecomMarquee() {
  return (
    <section className="w-full overflow-hidden bg-gradient-to-r from-[#020617] via-[#001B5E] to-[#020617] py-14">
      {/* Heading */}
      <div className="text-center mb-10 px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-white">
          Trusted Telecom Partners
        </h2>

        <p className="text-gray-300 mt-4 text-sm md:text-lg">
          Delivering Advanced Telecom Infrastructure Across India
        </p>
      </div>

      {/* Marquee Section */}
      <div className="relative overflow-hidden">
        {/* Left Blur */}
        <div className="absolute left-0 top-0 z-10 h-full w-16 md:w-28 bg-gradient-to-r from-[#020617] to-transparent"></div>

        {/* Right Blur */}
        <div className="absolute right-0 top-0 z-10 h-full w-16 md:w-28 bg-gradient-to-l from-[#020617] to-transparent"></div>

        {/* Marquee */}
        <div className="marquee-track">
          {[...telecomLogos, ...telecomLogos].map((item, index) => (
            // <div
            //   key={index}
            //   className="
            //     mx-3 md:mx-6
            //     min-w-[170px] md:min-w-[260px]
            //     h-[100px] md:h-[150px]
            //     rounded-3xl
            //     bg-white/10
            //     border border-white/10
            //     backdrop-blur-xl
            //     flex items-center justify-center
            //     shadow-[0_0_30px_rgba(59,130,246,0.35)]
            //     hover:scale-105
            //     hover:bg-white
            //     transition-all duration-500
            //     group
            //   "
            // >
            //   <img
            //     src={item.logo}
            //     alt={item.name}
            //     className="
            //       w-[90px] md:w-[140px]
            //       object-contain
            //       transition-all duration-500
            //       group-hover:scale-110
            //     "
            //   />
            // </div>
            <div
              key={index}
              className="
    mx-3 md:mx-6
    min-w-[170px] md:min-w-[260px]
    h-[100px] md:h-[150px]
    rounded-3xl
    bg-white
    border border-red-200
    backdrop-blur-xl
    flex items-center justify-center
    shadow-[0_0_30px_rgba(59,130,246,0.35)]
    hover:scale-105
    hover:bg-[#a8cef2]
    transition-all duration-500
    group
  "
            >
              <img
                src={item.logo}
                alt={item.name}
                className="
      w-[90px] md:w-[140px]
      object-contain
      transition-all duration-500
      group-hover:scale-110
      group-hover:brightness-0
      group-hover:invert
    "
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
