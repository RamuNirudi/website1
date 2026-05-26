import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

/* Typing animation */
const TypingText = ({ text, speed = 100, className = "" }) => {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let index = 0;

    setDisplayText("");

    const interval = setInterval(() => {
      setDisplayText(text.slice(0, index + 1));

      index++;

      if (index >= text.length) {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <div className={className}>
      {displayText}
      <span className="animate-pulse">|</span>
    </div>
  );
};

const FuturisticLoader = ({ setLoading }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 5500);

    return () => clearTimeout(timer);
  }, [setLoading]);

  return (
    <div className="fixed inset-0 bg-[#209cfa] overflow-hidden z-[9999]">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue via-[#FDAA48] to-[#FFDBBB]" />

      {/* Stars */}
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-[2px] h-[2px] rounded-full bg-cyan-300"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.8, 1],
          }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
          }}
        />
      ))}

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
          linear-gradient(rgba(0,255,255,.15) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,255,255,.15) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Fog */}
      <motion.div
        className="absolute bottom-0 w-full h-[250px]
        bg-gradient-to-t from-cyan-900/30
        to-transparent blur-3xl"
        animate={{
          x: [-50, 50, -50],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
        }}
      />

      {/* Towers */}
      <Tower left="10%" height="140px" delay={0} />
      <Tower left="28%" height="220px" delay={1} />
      <Tower left="48%" height="180px" delay={2} />
      <Tower left="68%" height="240px" delay={0.5} />
      <Tower left="88%" height="150px" delay={1.5} />

      {/* Radar */}
      <motion.div
        className="
        absolute
        top-[20%]
        left-1/2
        -translate-x-1/2
        w-[200px]
        h-[200px]
        md:w-[400px]
        md:h-[400px]
        rounded-full
        border
        border-cyan-500
        opacity-30
        "
      >
        <motion.div
          className="
          absolute
          w-[100px]
          md:w-[200px]
          h-[2px]
          bg-cyan-400
          top-1/2
          left-1/2
          origin-left
          "
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </motion.div>

      {/* Signal lines */}
      <Signal top="35%" />
      <Signal top="42%" />
      <Signal top="50%" />

      {/* Center */}
      <div
        className="
      absolute inset-0
      flex flex-col
      items-center
      justify-center
      z-[100]
      px-4
      "
      >
        {/* Top typing text */}
        <TypingText
          text="ENTERING INTO THE WORLD OF"
          speed={60}
          className="
          text-cyan-300
          text-center
          tracking-[3px]
          sm:tracking-[6px]
          md:tracking-[10px]
          text-[10px]
          sm:text-sm
          md:text-xl
          mb-4
          "
        />

        {/* Logo */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.5,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 1.5,
          }}
        >
          <img
            src="https://res.cloudinary.com/dejdlbimm/image/upload/v1779430226/final-Photoroom_s4ymex.png"
            alt="Principle ACS"
            className="
            w-[220px]
            sm:w-[320px]
            md:w-[450px]
            lg:w-[600px]
            xl:w-[700px]
            max-w-full
            h-auto
            object-contain
            "
          />
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{
            width: 0,
          }}
          animate={{
            width: "70%",
          }}
          transition={{
            delay: 1,
            duration: 3,
          }}
          className="
          max-w-[350px]
          h-[4px]
          rounded-full
          bg-gradient-to-r
          from-cyan-500
          via-purple-500
          to-cyan-500
          mt-5
          "
        />

        {/* Bottom typing */}
        <TypingText
          text="Initializing Telecom Intelligence..."
          speed={50}
          className="
          mt-5
          text-cyan-300
          text-center
          text-xs
          sm:text-sm
          md:text-lg
          "
        />
      </div>

      {/* Scanner */}
      <motion.div
        className="
        absolute
        w-full
        h-[2px]
        bg-cyan-400
        blur-sm
        "
        animate={{
          top: ["0%", "100%"],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />
    </div>
  );
};

const Signal = ({ top }) => (
  <motion.div
    className="absolute left-0 h-[1px] bg-cyan-400"
    style={{ top }}
    animate={{
      width: ["0%", "100%"],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
    }}
  />
);

const Tower = ({ left, height, delay }) => {
  return (
    <motion.div
      className="absolute bottom-0"
      style={{
        left,
        height,
        width: "40px",
      }}
      initial={{
        y: 200,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 1.5,
        delay,
      }}
    >
      <div className="relative mx-auto w-[6px] h-full bg-gradient-to-t from-gray-600 to-cyan-300">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-[30px] h-[2px] bg-cyan-400 left-[-12px]"
            style={{
              top: `${i * 12}%`,
            }}
          />
        ))}

        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute border border-cyan-400 rounded-full"
            style={{
              width: 35,
              height: 35,
              top: -10,
              left: -15,
            }}
            animate={{
              scale: [1, 3],
              opacity: [1, 0],
            }}
            transition={{
              duration: 2,
              delay: i * 0.5,
              repeat: Infinity,
            }}
          />
        ))}

        <motion.div
          className="absolute top-0 left-[-5px] w-3 h-3 rounded-full bg-red-500"
          animate={{
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
          }}
        />
      </div>
    </motion.div>
  );
};

export default FuturisticLoader;

//----------perfect 1------------//
// import React, { useEffect } from "react";
// import { motion } from "framer-motion";

// const FuturisticLoader = ({ setLoading }) => {
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 5500);

//     return () => clearTimeout(timer);
//   }, [setLoading]);

//   return (
//     <div className="fixed inset-0 bg-[#209cfa] overflow-hidden z-[9999]">
//       {/* Background */}
//       <div className="absolute inset-0 bg-gradient-to-b from-blue via-[#FDAA48] to-[#FFDBBB]" />

//       {/* Stars */}
//       {[...Array(50)].map((_, i) => (
//         <motion.div
//           key={i}
//           className="absolute w-[2px] h-[2px] rounded-full bg-cyan-300"
//           style={{
//             top: `${Math.random() * 100}%`,
//             left: `${Math.random() * 100}%`,
//           }}
//           animate={{
//             opacity: [0.2, 1, 0.2],
//             scale: [1, 1.8, 1],
//           }}
//           transition={{
//             duration: 2 + Math.random() * 3,
//             repeat: Infinity,
//           }}
//         />
//       ))}

//       {/* Grid */}
//       <div
//         className="absolute inset-0 opacity-20"
//         style={{
//           backgroundImage: `
//             linear-gradient(rgba(0,255,255,.15) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(0,255,255,.15) 1px, transparent 1px)
//           `,
//           backgroundSize: "40px 40px",
//         }}
//       />

//       {/* Fog */}
//       <motion.div
//         className="absolute bottom-0 w-full h-[250px] bg-gradient-to-t from-cyan-900/30 to-transparent blur-3xl"
//         animate={{
//           x: [-50, 50, -50],
//         }}
//         transition={{
//           duration: 15,
//           repeat: Infinity,
//         }}
//       />

//       {/* Towers */}
//       <Tower left="10%" height="140px" delay={0} />
//       <Tower left="28%" height="220px" delay={1} />
//       <Tower left="48%" height="180px" delay={2} />
//       <Tower left="68%" height="240px" delay={0.5} />
//       <Tower left="88%" height="150px" delay={1.5} />

//       {/* Radar */}
//       <motion.div
//         className="
//         absolute
//         top-[20%]
//         left-1/2
//         -translate-x-1/2
//         w-[200px]
//         h-[200px]
//         md:w-[400px]
//         md:h-[400px]
//         rounded-full
//         border
//         border-cyan-500
//         opacity-30
//         "
//       >
//         <motion.div
//           className="
//           absolute
//           w-[100px]
//           md:w-[200px]
//           h-[2px]
//           bg-cyan-400
//           top-1/2
//           left-1/2
//           origin-left
//           "
//           animate={{
//             rotate: 360,
//           }}
//           transition={{
//             duration: 4,
//             repeat: Infinity,
//             ease: "linear",
//           }}
//         />
//       </motion.div>

//       {/* Signal lines */}
//       <Signal top="35%" />
//       <Signal top="42%" />
//       <Signal top="50%" />

//       {/* Center content */}
//       <div className="absolute inset-0 flex flex-col items-center justify-center z-[100] px-4">
//         {/* Top Text */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.5 }}
//           className="
//           text-cyan-300
//           text-center
//           tracking-[3px]
//           sm:tracking-[6px]
//           md:tracking-[10px]
//           text-[10px]
//           sm:text-sm
//           md:text-xl

//           "
//         >
//           ENTERING INTO THE WORLD OF
//         </motion.div>

//         {/* Logo */}
//         <motion.div
//           initial={{
//             opacity: 0,
//             scale: 0.5,
//           }}
//           animate={{
//             opacity: 1,
//             scale: 1,
//           }}
//           transition={{
//             duration: 1.5,
//           }}
//         >
//           <img
//             src="https://res.cloudinary.com/dejdlbimm/image/upload/v1779430226/final-Photoroom_s4ymex.png"
//             alt="Principle ACS"
//             className="
//             w-[290px]
//             sm:w-[320px]
//             md:w-[450px]
//             lg:w-[750px]
//             xl:w-[900px]
//             max-w-full
//             h-auto
//             object-contain
//             "
//           />
//         </motion.div>

//         {/* Progress bar */}
//         <motion.div
//           initial={{
//             width: 0,
//           }}
//           animate={{
//             width: "70%",
//           }}
//           transition={{
//             delay: 1,
//             duration: 3,
//           }}
//           className="
//           max-w-[350px]
//           h-[4px]
//           rounded-full
//           bg-gradient-to-r
//           from-cyan-500
//           via-purple-500
//           to-cyan-500
//           mt-5
//           "
//         />

//         {/* Bottom Text */}
//         <motion.div
//           className="
//           mt-5
//           text-cyan-300
//           text-center
//           text-xs
//           sm:text-sm
//           md:text-lg
//           "
//           animate={{
//             opacity: [0, 1, 1, 0],
//           }}
//           transition={{
//             duration: 3,
//             repeat: Infinity,
//           }}
//         >
//           Initializing Telecom Intelligence...
//         </motion.div>
//       </div>

//       {/* Scanner */}
//       <motion.div
//         className="absolute w-full h-[2px] bg-cyan-400 blur-sm"
//         animate={{
//           top: ["0%", "100%"],
//         }}
//         transition={{
//           duration: 2,
//           repeat: Infinity,
//         }}
//       />
//     </div>
//   );
// };

// const Signal = ({ top }) => (
//   <motion.div
//     className="absolute left-0 h-[1px] bg-cyan-400"
//     style={{ top }}
//     animate={{
//       width: ["0%", "100%"],
//     }}
//     transition={{
//       duration: 3,
//       repeat: Infinity,
//     }}
//   />
// );

// const Tower = ({ left, height, delay }) => {
//   return (
//     <motion.div
//       className="absolute bottom-0"
//       style={{
//         left,
//         height,
//         width: "40px",
//       }}
//       initial={{
//         y: 200,
//         opacity: 0,
//       }}
//       animate={{
//         y: 0,
//         opacity: 1,
//       }}
//       transition={{
//         duration: 1.5,
//         delay,
//       }}
//     >
//       <div className="relative mx-auto w-[6px] h-full bg-gradient-to-t from-gray-600 to-cyan-300">
//         {[...Array(8)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute w-[30px] h-[2px] bg-cyan-400 left-[-12px]"
//             style={{
//               top: `${i * 12}%`,
//             }}
//           />
//         ))}

//         {[...Array(3)].map((_, i) => (
//           <motion.div
//             key={i}
//             className="absolute border border-cyan-400 rounded-full"
//             style={{
//               width: 35,
//               height: 35,
//               top: -10,
//               left: -15,
//             }}
//             animate={{
//               scale: [1, 3],
//               opacity: [1, 0],
//             }}
//             transition={{
//               duration: 2,
//               delay: i * 0.5,
//               repeat: Infinity,
//             }}
//           />
//         ))}

//         <motion.div
//           className="absolute top-0 left-[-5px] w-3 h-3 rounded-full bg-red-500"
//           animate={{
//             opacity: [0, 1, 0],
//           }}
//           transition={{
//             duration: 1,
//             repeat: Infinity,
//           }}
//         />
//       </div>
//     </motion.div>
//   );
// };

// export default FuturisticLoader;

//-------perfect-------------//

// import React, { useEffect } from "react";
// import { motion } from "framer-motion";

// const FuturisticLoader = ({ setLoading }) => {
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 5500);

//     return () => clearTimeout(timer);
//   }, [setLoading]);

//   return (
//     <div className="fixed inset-0 bg-[#209cfa] overflow-hidden z-[9999]">
//       {/* Futuristic background */}
//       <div className="absolute inset-0 bg-gradient-to-b from-blue via-[#FDAA48] to-[#FFDBBB]" />

//       {/* Stars */}
//       {[...Array(50)].map((_, i) => (
//         <motion.div
//           key={i}
//           className="absolute w-[2px] h-[2px] rounded-full bg-cyan-300"
//           style={{
//             top: `${Math.random() * 100}%`,
//             left: `${Math.random() * 100}%`,
//           }}
//           animate={{
//             opacity: [0.2, 1, 0.2],
//             scale: [1, 1.8, 1],
//           }}
//           transition={{
//             duration: 2 + Math.random() * 3,
//             repeat: Infinity,
//           }}
//         />
//       ))}

//       {/* Background Grid */}
//       <div
//         className="absolute inset-0 opacity-20"
//         style={{
//           backgroundImage: `
//           linear-gradient(rgba(0,255,255,.15) 1px, transparent 1px),
//           linear-gradient(90deg, rgba(0,255,255,.15) 1px, transparent 1px)
//           `,
//           backgroundSize: "40px 40px",
//         }}
//       />

//       {/* Fog */}
//       <motion.div
//         className="absolute bottom-0 w-full h-[250px] bg-gradient-to-t from-cyan-900/30 to-transparent blur-3xl"
//         animate={{
//           x: [-50, 50, -50],
//         }}
//         transition={{
//           duration: 15,
//           repeat: Infinity,
//         }}
//       />

//       {/* TELECOM TOWERS */}

//       <Tower left="10%" height="230px" delay={0} />
//       <Tower left="28%" height="340px" delay={1} />
//       <Tower left="48%" height="280px" delay={2} />
//       <Tower left="68%" height="370px" delay={0.5} />
//       <Tower left="88%" height="240px" delay={1.5} />

//       {/* Rotating Radar */}
//       <motion.div
//         className="absolute top-[20%] left-[50%] w-[400px] h-[400px] rounded-full border border-cyan-500 opacity-30"
//         style={{ transform: "translateX(-50%)" }}
//       >
//         <motion.div
//           className="absolute w-[200px] h-[2px] bg-cyan-400 top-1/2 left-1/2 origin-left"
//           animate={{ rotate: 360 }}
//           transition={{
//             duration: 4,
//             repeat: Infinity,
//             ease: "linear",
//           }}
//         />
//       </motion.div>

//       {/* Signal lines */}
//       <Signal top="35%" />
//       <Signal top="42%" />
//       <Signal top="50%" />

//       {/* Center text */}

//       <div className="absolute inset-0 flex items-center justify-center flex-col z-50">
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 0.5 }}
//           className="text-cyan-300 tracking-[10px] text-sm md:text-xl"
//         >
//           ENTERING INTO THE WORLD OF
//         </motion.div>

//         <motion.h1
//           initial={{
//             opacity: 0,
//             scale: 0.4,
//           }}
//           animate={{
//             opacity: 1,
//             scale: 1,
//             textShadow: ["0 0 10px cyan", "0 0 30px cyan", "0 0 60px cyan"],
//           }}
//           transition={{
//             duration: 1.5,
//           }}
//           className="text-white text-4xl calibri-text md:text-8xl font-black mt-5 "
//         >
//           <img src="https://res.cloudinary.com/dejdlbimm/image/upload/v1779430226/final-Photoroom_s4ymex.png" />

//           {/* <img src="https://res.cloudinary.com/dejdlbimm/image/upload/v1779426181/pacs-image2_swoakp.png" /> */}
//           {/* PR🗼NC🗼PLE ACS */}
//         </motion.h1>
//         {/* <motion.h1 className="text-white text-4xl md:text-8xl font-black mt-5 flex items-center justify-center gap-0">
//           PR
//           <img
//             src="https://res.cloudinary.com/dejdlbimm/image/upload/v1779360123/eiffel-tower-travel1_z1reiw.png"
//             alt="tower"
//             className="w-40 h-70 md:w-60 md:h-70 inline-block"
//           />
//           NC
//           <img
//             src="https://res.cloudinary.com/dejdlbimm/image/upload/v1779359542/tower2_kqxiow.png"
//             alt="tower"
//             className="w-10 h-10 md:w-20 md:h-20 inline-block"
//           />
//           PLE ACS
//         </motion.h1> */}

//         <motion.div
//           initial={{ width: 0 }}
//           animate={{ width: "350px" }}
//           transition={{
//             delay: 1,
//             duration: 3,
//           }}
//           className="h-[4px] bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 rounded-full mt-8"
//         />

//         <motion.div
//           className="mt-8 text-cyan-400 text-white"
//           animate={{
//             opacity: [0, 1, 1, 0],
//           }}
//           transition={{
//             duration: 3,
//             repeat: Infinity,
//           }}
//         >
//           Initializing Telecom Intelligence...
//         </motion.div>
//       </div>

//       {/* Scanning line */}
//       <motion.div
//         className="absolute w-full h-[2px] bg-cyan-400 blur-sm"
//         animate={{
//           top: ["0%", "100%"],
//         }}
//         transition={{
//           duration: 2,
//           repeat: Infinity,
//         }}
//       />
//     </div>
//   );
// };

// const Signal = ({ top }) => (
//   <motion.div
//     className="absolute left-0 h-[1px] bg-cyan-400"
//     style={{ top }}
//     animate={{
//       width: ["0%", "100%"],
//     }}
//     transition={{
//       duration: 3,
//       repeat: Infinity,
//     }}
//   />
// );

// const Tower = ({ left, height, delay }) => {
//   return (
//     <motion.div
//       className="absolute bottom-0"
//       style={{
//         left,
//         height,
//         width: "50px",
//       }}
//       initial={{
//         y: 200,
//         opacity: 0,
//       }}
//       animate={{
//         y: 0,
//         opacity: 1,
//       }}
//       transition={{
//         duration: 1.5,
//         delay,
//       }}
//     >
//       {/* Tower structure */}
//       <div className="relative mx-auto w-[6px] h-full bg-gradient-to-t from-gray-600 to-cyan-300">
//         {/* cross bars */}
//         {[...Array(8)].map((_, i) => (
//           <div
//             key={i}
//             className="absolute w-[40px] h-[2px] bg-cyan-400 left-[-17px]"
//             style={{
//               top: `${i * 12}%`,
//             }}
//           />
//         ))}

//         {/* signal circles */}
//         {[...Array(3)].map((_, i) => (
//           <motion.div
//             key={i}
//             className="absolute border border-cyan-400 rounded-full"
//             style={{
//               width: 40,
//               height: 40,
//               top: -10,
//               left: -18,
//             }}
//             animate={{
//               scale: [1, 3],
//               opacity: [1, 0],
//             }}
//             transition={{
//               duration: 2,
//               delay: i * 0.5,
//               repeat: Infinity,
//             }}
//           />
//         ))}

//         {/* aviation red light */}
//         <motion.div
//           className="absolute top-0 left-[-5px] w-4 h-4 rounded-full bg-red-500"
//           animate={{
//             opacity: [0, 1, 0],
//           }}
//           transition={{
//             duration: 1,
//             repeat: Infinity,
//           }}
//         />
//       </div>
//     </motion.div>
//   );
// };

// export default FuturisticLoader;

// --------------------with image-------------------------------//

// import React, { useEffect } from "react";
// import { motion } from "framer-motion";

// import backgroundImage from "../assets/futuristic-bg.png";

// const FuturisticLoader = ({ setLoading }) => {
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 5000);

//     return () => clearTimeout(timer);
//   }, [setLoading]);

//   return (
//     <div className="fixed inset-0 overflow-hidden bg-black z-[9999]">
//       {/* Background Image */}

//       <motion.img
//         src={backgroundImage}
//         alt=""
//         className="absolute inset-0 w-full h-full object-cover"
//         initial={{ scale: 1.1 }}
//         animate={{ scale: 1 }}
//         transition={{
//           duration: 5,
//         }}
//       />

//       {/* Dark Overlay */}

//       <div className="absolute inset-0 bg-black/30" />

//       {/* Animated Stars */}

//       {[...Array(30)].map((_, i) => (
//         <motion.div
//           key={i}
//           className="absolute w-[2px] h-[2px] rounded-full bg-cyan-300"
//           style={{
//             left: `${(i * 7) % 100}%`,
//             top: `${(i * 5) % 100}%`,
//           }}
//           animate={{
//             opacity: [0.2, 1, 0.2],
//           }}
//           transition={{
//             duration: 2,
//             repeat: Infinity,
//             delay: i * 0.1,
//           }}
//         />
//       ))}

//       {/* Radar */}

//       <div className="absolute top-[10%] left-1/2 -translate-x-1/2">
//         <div className="relative w-[350px] h-[350px] rounded-full border border-cyan-500/20">
//           <motion.div
//             className="absolute top-1/2 left-1/2 w-[170px] h-[2px] bg-cyan-400 origin-left"
//             animate={{
//               rotate: 360,
//             }}
//             transition={{
//               duration: 4,
//               repeat: Infinity,
//               ease: "linear",
//             }}
//           />
//         </div>
//       </div>

//       {/* Signal Waves */}

//       {[...Array(8)].map((_, i) => (
//         <motion.div
//           key={i}
//           className="absolute border border-cyan-400 rounded-full"
//           style={{
//             left: `${10 + i * 10}%`,
//             bottom: "120px",
//           }}
//           initial={{
//             width: 20,
//             height: 20,
//             opacity: 1,
//           }}
//           animate={{
//             width: 140,
//             height: 140,
//             opacity: 0,
//           }}
//           transition={{
//             duration: 2,
//             repeat: Infinity,
//             delay: i * 0.4,
//           }}
//         />
//       ))}

//       {/* Tower Lights */}

//       {[...Array(12)].map((_, i) => (
//         <motion.div
//           key={i}
//           className="absolute w-2 h-2 rounded-full bg-red-500"
//           style={{
//             left: `${6 + i * 8}%`,
//             bottom: `${260 + (i % 3) * 30}px`,
//           }}
//           animate={{
//             opacity: [0, 1, 0],
//           }}
//           transition={{
//             duration: 1,
//             repeat: Infinity,
//             delay: i * 0.2,
//           }}
//         />
//       ))}

//       {/* Bottom Loading UI */}

//       <div className="absolute bottom-14 left-1/2 -translate-x-1/2 z-50">
//         <motion.div
//           animate={{
//             opacity: [0.5, 1, 0.5],
//           }}
//           transition={{
//             duration: 1.5,
//             repeat: Infinity,
//           }}
//           className="text-center"
//         >
//           <p className="text-cyan-300 tracking-[5px] text-sm md:text-lg">
//             INITIALIZING SYSTEM...
//           </p>

//           <div className="w-[300px] md:w-[400px] h-[6px] rounded-full bg-white/20 mt-5 overflow-hidden">
//             <motion.div
//               className="h-full bg-cyan-400"
//               initial={{
//                 width: "0%",
//               }}
//               animate={{
//                 width: "100%",
//               }}
//               transition={{
//                 duration: 5,
//               }}
//             />
//           </div>

//           <motion.p
//             className="text-cyan-400 mt-4 text-sm"
//             animate={{
//               opacity: [0.4, 1, 0.4],
//             }}
//             transition={{
//               duration: 1,
//               repeat: Infinity,
//             }}
//           >
//             Establishing Secure Telecom Connection...
//           </motion.p>
//         </motion.div>
//       </div>

//       {/* Scanner */}

//       <motion.div
//         className="absolute left-0 w-full h-[2px] bg-cyan-400 blur-sm"
//         animate={{
//           top: ["0%", "100%"],
//         }}
//         transition={{
//           duration: 2,
//           repeat: Infinity,
//         }}
//       />
//     </div>
//   );
// };

// export default FuturisticLoader;
