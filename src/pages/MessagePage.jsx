///-------------------version v3(night mode updated)---------------------///

import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const managementMessages = [
  {
    id: 1,
    name: "Sandeep Mirmire",
    role: "Founder",
    company: "Principle ACS",
    image:
      "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837787/sandeep_sir_i1obdb.png",
    title: "Message from Chairman",
    description:
      "Mirmire Sandeep a Civil Engineer with a Master’s degree in Business Management from the Indian School of Business, is renowned for his technical expertise and management excellence in the Telecom and Energy sectors. With over 36 years of experience in business leadership, strategic planning, detailed engineering, and project management, he has successfully contributed to numerous projects in Power Generation, Power Transmission, Telecom Infrastructure, Heavy Industrial Structures, Commercial and Residential Developments, and specialized projects such as film city development, greenhouses, umbilical towers, and underground townships across India and overseas.He is currently leading Principle ACS and has played a key role in expanding the company’s presence across multiple states in India as well as internationally within a short span of time. Prior to founding Principle ACS, he served as Director of Ramboll Telecom and Power Engineering.",
  },

  {
    id: 2,
    name: "CJ Pramod",
    role: "Marketing Head",
    company: "Principle ACS",
    image:
      "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837802/pramod_sir_jbumdn.png",
    title: "Message from Vice-Chairman",
    description:
      "Pramod holds a PGDMM and an MBA in CRM, with over 32 years of experience in Sales, Marketing, and Operations across the Telecom and Pharmaceutical sectors. He stays abreast of evolving business, industry, and market trends, aligning organizational goals with the strategic direction of the business. Throughout his career, he has consistently delivered sustained business growth and revenue generation in dynamic and challenging market environments. He currently leads the Sales and Marketing functions while also overseeing Operations.",
  },

  {
    id: 3,
    name: "R Senthil Kumar",
    role: "Finance Head",
    company: "Principle ACS",
    image:
      "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837821/Senthil_sir_gmfj1k.png",
    title: "Message from Founder & MD",
    description:
      "Senthil is a Mechanical Engineer with an MBA and over 21 years of experience in Project Management within the Telecom sector. He is confident in his ability to achieve organizational goals and approaches challenging tasks with a positive “can-do” attitude. His strengths lie in project planning and management, with a strong ability to listen and respond constructively to project requirements and challenges. He is well known for his meticulous approach, administrative expertise, and integrity. He currently manages overall administration and also supports operational activities.",
  },

  {
    id: 4,
    name: "Vibhor Jain",
    role: "Operations Head",
    company: "Principle ACS",
    image:
      "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837834/vibhor_sir_binhpr.png",
    title: "Message from Academic Advisor",
    description:
      "Vibhor holds an MBA in Telecom Management and a Bachelor’s degree in Electronics and Communications, with over 17 years of experience in the Telecom industry. He possesses extensive knowledge in Product Development, Project Planning, and Field Operations Management. A proactive and dynamic professional with a strong “can-do” attitude, Vibhor consistently understands and delivers solutions aligned with client requirements. He currently serves as a Key Account Manager for one of the organization’s major clients.",
  },

  {
    id: 5,
    name: "M Phani Mohan",
    role: "Technical Head",
    company: "Principle ACS",
    image:
      "https://res.cloudinary.com/dejdlbimm/image/upload/v1779081523/Phani_Mohan_levv9n.png",
    title: "Message from Academic Advisor",
    description:
      "M Phani Mohan A Civil Engineer with 34 years’ experience of infrastructure industry viz. Roads, Building, Irrigation canals, and Telecom & Network implementation. Phani effectively applies technical knowledge, quick in identifying the core issues in a complex situation & proposes innovative solutions. He stays calm & enjoys guiding, mentoring young engineers, along with managing EPC & telecom infra projects. He also functions as a Key account manager to a key client.",
  },
];

export default function MessagePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const member = managementMessages.find((item) => item.id === Number(id));

  if (!member) {
    return (
      <div className="h-screen flex justify-center items-center text-3xl dark:bg-black dark:text-white">
        Member not found
      </div>
    );
  }

  return (
    <section
      className="
      min-h-screen
      py-10 px-5

      bg-gradient-to-br
      from-[#83c9f2]
      via-[#bde4ff]
      to-white

      dark:from-[#0f172a]
      dark:via-[#111827]
      dark:to-[#020617]

      transition-all duration-500
      "
    >
      <br />
      <br />
      <br />
      <br />
      <div className="max-w-7xl mx-auto mt-4">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="
          mb-8
          px-6 py-3
          rounded-xl
          font-medium

          bg-black
          text-white

          hover:scale-105
          transition-all duration-300

          dark:bg-gray-700
          dark:hover:bg-gray-600 mt-5
          "
        >
          ← Back
        </button>

        {/* Main Card */}
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          whileHover={{
            y: -5,
          }}
          className="
          rounded-[35px]
          overflow-hidden
          p-8

          bg-white/30
          dark:bg-gray-900/50

          backdrop-blur-xl

          border
          border-white/50
          dark:border-gray-700

          shadow-2xl
          "
        >
          <div className="grid lg:grid-cols-[380px_1fr] gap-10 items-center">
            {/* Image */}
            <motion.div
              whileHover={{
                scale: 1.03,
              }}
            >
              <div className="relative">
                <div
                  className="
                  absolute
                  inset-0
                  bg-[#f58220]/20
                  rounded-full
                  blur-3xl
                  "
                />

                <img
                  src={member.image}
                  alt={member.name}
                  className="
                  relative
                  w-full
                  h-[450px]
                  md:h-[550px]
                  object-cover
                  rounded-3xl

                  
                  
                  dark:border-gray-700

                  shadow-xl
                  transition-all
                  duration-700
                  hover:scale-105
                  "
                />
              </div>
            </motion.div>

            {/* Content */}
            <div>
              <motion.h2
                initial={{
                  opacity: 0,
                  x: -40,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: 0.2,
                }}
                className="
                text-4xl
                md:text-5xl
                font-bold
                mb-4

                text-[#f58220]
                dark:text-orange-400
                "
              >
                {member.name}
              </motion.h2>

              <h3
                className="
                text-xl
                font-semibold
                mb-6

                text-gray-700
                dark:text-gray-300
                "
              >
                {member.role} | {member.company}
              </h3>

              <motion.h4
                animate={{
                  y: [0, -4, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                }}
                className="
                text-2xl
                font-bold
                mb-6

                text-gray-800
                dark:text-white
                "
              >
                ✨ A Visionary Leader Who Inspires Growth
              </motion.h4>

              {/* Description card */}
              <div
                className="
                rounded-2xl
                p-6

                bg-white/50
                dark:bg-gray-800/50

                border
                border-white/50
                dark:border-gray-700

                backdrop-blur-md
                shadow-lg
                "
              >
                <p
                  className="
                  text-lg
                  leading-9

                  text-gray-700
                  dark:text-gray-200
                  "
                >
                  {member.description}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

////////////// version v2 //////////////////////

// import React from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { motion } from "framer-motion";

// const managementMessages = [
//   {
//     id: 1,
//     name: "Sandeep Mirmire",
//     role: "Founder",
//     company: "Principle ACS",
//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837787/sandeep_sir_i1obdb.png",
//     title: "Message from Chairman",
//     description:
//       "Mirmire Sandeep a Civil Engineer with a Master’s degree in Business Management from the Indian School of Business, is renowned for his technical expertise and management excellence in the Telecom and Energy sectors. With over 36 years of experience in business leadership, strategic planning, detailed engineering, and project management, he has successfully contributed to numerous projects in Power Generation, Power Transmission, Telecom Infrastructure, Heavy Industrial Structures, Commercial and Residential Developments, and specialized projects such as film city development, greenhouses, umbilical towers, and underground townships across India and overseas.He is currently leading Principle ACS and has played a key role in expanding the company’s presence across multiple states in India as well as internationally within a short span of time. Prior to founding Principle ACS, he served as Director of Ramboll Telecom and Power Engineering.",
//   },

//   {
//     id: 2,
//     name: "CJ Pramod",
//     role: "Marketing Head",
//     company: "Principle ACS",
//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837802/pramod_sir_jbumdn.png",
//     title: "Message from Vice-Chairman",
//     description:
//       "Pramod holds a PGDMM and an MBA in CRM, with over 32 years of experience in Sales, Marketing, and Operations across the Telecom and Pharmaceutical sectors. He stays abreast of evolving business, industry, and market trends, aligning organizational goals with the strategic direction of the business. Throughout his career, he has consistently delivered sustained business growth and revenue generation in dynamic and challenging market environments. He currently leads the Sales and Marketing functions while also overseeing Operations.",
//   },

//   {
//     id: 3,
//     name: "R Senthil Kumar",
//     role: "Finance Head",
//     company: "Principle ACS",
//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837821/Senthil_sir_gmfj1k.png",
//     title: "Message from Founder & MD",
//     description:
//       "Senthil is a Mechanical Engineer with an MBA and over 21 years of experience in Project Management within the Telecom sector. He is confident in his ability to achieve organizational goals and approaches challenging tasks with a positive “can-do” attitude. His strengths lie in project planning and management, with a strong ability to listen and respond constructively to project requirements and challenges. He is well known for his meticulous approach, administrative expertise, and integrity. He currently manages overall administration and also supports operational activities.",
//   },

//   {
//     id: 4,
//     name: "Vibhor Jain",
//     role: "Operations Head",
//     company: "Principle ACS",
//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837834/vibhor_sir_binhpr.png",
//     title: "Message from Academic Advisor",
//     description:
//       "Vibhor holds an MBA in Telecom Management and a Bachelor’s degree in Electronics and Communications, with over 17 years of experience in the Telecom industry. He possesses extensive knowledge in Product Development, Project Planning, and Field Operations Management. A proactive and dynamic professional with a strong “can-do” attitude, Vibhor consistently understands and delivers solutions aligned with client requirements. He currently serves as a Key Account Manager for one of the organization’s major clients.",
//   },

//   {
//     id: 5,
//     name: "M Phani Mohan",
//     role: "Technical Head",
//     company: "Principle ACS",
//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1779081523/Phani_Mohan_levv9n.png",
//     title: "Message from Academic Advisor",
//     description:
//       "M Phani Mohan A Civil Engineer with 34 years’ experience of infrastructure industry viz. Roads, Building, Irrigation canals, and Telecom & Network implementation. Phani effectively applies technical knowledge, quick in identifying the core issues in a complex situation & proposes innovative solutions. He stays calm & enjoys guiding, mentoring young engineers, along with managing EPC & telecom infra projects. He also functions as a Key account manager to a key client.",
//   },
// ];

// export default function MessagePage() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const member = managementMessages.find((item) => item.id === Number(id));

//   if (!member) {
//     return (
//       <div className="h-screen flex items-center justify-center text-3xl">
//         Member not found
//       </div>
//     );
//   }

//   return (
//     <section className="min-h-screen bg-gradient-to-br from-[#83c9f2] via-[#bde4ff] to-white py-10 px-5 ">
//       <div className="max-w-7xl mx-auto mt-4">
//         {/* Back Button */}
//         <button
//           onClick={() => navigate(-1)}
//           className="
//           mb-8
//           bg-black
//           text-white
//           px-6
//           py-3
//           rounded-xl
//           hover:bg-gray-800
//           hover:scale-105
//           transition-all
//           duration-300
//           mt-5
//           "
//         >
//           ← Back
//         </button>

//         {/* Main Card */}
//         <motion.div
//           initial={{
//             opacity: 0,
//             y: 50,
//           }}
//           animate={{
//             opacity: 1,
//             y: 0,
//           }}
//           transition={{
//             duration: 0.8,
//           }}
//           whileHover={{
//             y: -5,
//           }}
//           className="
//           bg-white/30
//           backdrop-blur-xl
//           rounded-[30px]
//           border
//           border-white/40
//           shadow-2xl
//           overflow-hidden
//           p-8
//           "
//         >
//           <div className="grid lg:grid-cols-[380px_1fr] gap-10 items-center">
//             {/* Image */}
//             <motion.div
//               whileHover={{
//                 scale: 1.03,
//               }}
//               transition={{
//                 duration: 0.4,
//               }}
//               className="relative"
//             >
//               <div
//                 className="
//               absolute
//               inset-0
//               bg-[#f58220]/20
//               rounded-full
//               blur-3xl
//               "
//               ></div>

//               <img
//                 src={member.image}
//                 alt={member.name}
//                 className="
//                 relative
//                 w-full
//                 h-[450px]
//                 md:h-[550px]
//                 object-cover
//                 rounded-3xl
//                 shadow-xl
//                 transition-all
//                 duration-700
//                 hover:scale-105
//                 "
//               />
//             </motion.div>

//             {/* Content */}
//             <div>
//               <motion.h2
//                 initial={{
//                   opacity: 0,
//                   x: -30,
//                 }}
//                 animate={{
//                   opacity: 1,
//                   x: 0,
//                 }}
//                 transition={{
//                   delay: 0.3,
//                 }}
//                 className="
//                 text-4xl
//                 md:text-5xl
//                 font-bold
//                 text-[#f58220]
//                 mb-4
//                 "
//               >
//                 {member.name}
//               </motion.h2>

//               <h3
//                 className="
//               text-xl
//               text-gray-700
//               font-semibold
//               mb-6
//               "
//               >
//                 {member.role} | {member.company}
//               </h3>

//               <motion.h4
//                 animate={{
//                   y: [0, -4, 0],
//                 }}
//                 transition={{
//                   repeat: Infinity,
//                   duration: 3,
//                 }}
//                 className="
//                 text-2xl
//                 font-bold
//                 text-gray-800
//                 mb-6
//                 "
//               >
//                 ✨ A Visionary Leader Who Inspires Growth
//               </motion.h4>

//               <div
//                 className="
//                 bg-white/50
//                 backdrop-blur-md
//                 rounded-2xl
//                 p-6
//                 border
//                 border-white/50
//                 shadow-lg
//                 "
//               >
//                 <p
//                   className="
//                   text-gray-700
//                   text-lg
//                   leading-9
//                   "
//                 >
//                   {member.description}
//                 </p>
//               </div>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

////////////////////verion v1/////////////////////

// import React from "react";
// import { useParams, useNavigate } from "react-router-dom";

// const managementMessages = [
//   {
//     id: 1,
//     name: "Sandeep Mirmire",
//     role: "Founder",
//     company: "Principle ACS",

//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837787/sandeep_sir_i1obdb.png",

//     title: "Message from Chairman",

//     description:
//       "M.Sandeep a Civil Engineer with a Master’s degree in Business Management from the Indian School of Business, is renowned for his technical expertise and management excellence in the Telecom and Energy sectors. With over 36 years of experience in business leadership, strategic planning, detailed engineering, and project management, he has successfully contributed to numerous projects in Power Generation, Power Transmission, Telecom Infrastructure, Heavy Industrial Structures, Commercial and Residential Developments, and specialized projects such as film city development, greenhouses, umbilical towers, and underground townships across India and overseas.He is currently leading Principle ACS and has played a key role in expanding the company’s presence across multiple states in India as well as internationally within a short span of time. Prior to founding Principle ACS, he served as Director of Ramboll Telecom and Power Engineering.",
//   },

//   {
//     id: 2,
//     name: "CJ Pramod",
//     role: "Marketing Head",
//     company: "Principle ACS",

//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837802/pramod_sir_jbumdn.png",

//     title: "Message from Vice-Chairman",

//     description:
//       "Pramod holds a PGDMM and an MBA in CRM, with over 32 years of experience in Sales, Marketing, and Operations across the Telecom and Pharmaceutical sectors. He stays abreast of evolving business, industry, and market trends, aligning organizational goals with the strategic direction of the business. Throughout his career, he has consistently delivered sustained business growth and revenue generation in dynamic and challenging market environments. He currently leads the Sales and Marketing functions while also overseeing Operations.",
//   },

//   {
//     id: 3,
//     name: "R Senthil Kumar",
//     role: "Finance Head",
//     company: "Principle ACS",

//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837821/Senthil_sir_gmfj1k.png",

//     title: "Message from Founder & MD",

//     description:
//       "Senthil is a Mechanical Engineer with an MBA and over 21 years of experience in Project Management within the Telecom sector. He is confident in his ability to achieve organizational goals and approaches challenging tasks with a positive “can-do” attitude. His strengths lie in project planning and management, with a strong ability to listen and respond constructively to project requirements and challenges. He is well known for his meticulous approach, administrative expertise, and integrity. He currently manages overall administration and also supports operational activities.",
//   },

//   {
//     id: 4,
//     name: "Vibhor Jain",
//     role: "Operations Head",
//     company: "Principle ACS",

//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837834/vibhor_sir_binhpr.png",

//     title: "Message from Academic Advisor",

//     description:
//       "Vibhor holds an MBA in Telecom Management and a Bachelor’s degree in Electronics and Communications, with over 17 years of experience in the Telecom industry. He possesses extensive knowledge in Product Development, Project Planning, and Field Operations Management. A proactive and dynamic professional with a strong “can-do” attitude, Vibhor consistently understands and delivers solutions aligned with client requirements. He currently serves as a Key Account Manager for one of the organization’s major clients.",
//   },
//   {
//     id: 5,
//     name: "M Phani Mohan",
//     role: "Technical Head",
//     company: "Principle ACS",

//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1779081523/Phani_Mohan_levv9n.png",

//     title: "Message from Academic Advisor",

//     description:
//       "M Phani Mohan A Civil Engineer with 34 years’ experience of infrastructure industry viz. Roads, Building, Irrigation canals, and Telecom & Network implementation. Phani effectively applies technical knowledge, quick in identifying the core issues in a complex situation & proposes innovative solutions. He stays calm & enjoys guiding, mentoring young engineers, along with managing EPC & telecom infra projects. He also functions as a Key account manager to a key client.",
//   },
// ];

// export default function MessagePage() {
//   const { id } = useParams();

//   const navigate = useNavigate();

//   const member = managementMessages.find((item) => item.id === Number(id));

//   return (
//     <section className="bg-[#83c9f2] min-h-screen  pt-12">
//       {/* Orange Banner */}
//       {/* <div className="bg-[#83c9f2] h-[250px] pt-5">
//         <div className="max-w-7xl mx-auto h-full flex items-center px-6">
//           <div>
//             <h2 className="text-white text-5xl font-bold mb-3">
//               {member.title}
//             </h2>

//             <h1 className="text-white text-6xl font-bold">{member.name}</h1>
//           </div>
//         </div>
//       </div> */}

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-6 py-16">
//         <div className="grid lg:grid-cols-2 gap-16 items-start">
//           {/* Left Side */}
//           <div>
//             <button
//               onClick={() => navigate(-1)}
//               className="mb-8 bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-md transition-all duration-300"
//             >
//               ← Back
//             </button>

//             <h2 className="text-[#f58220] text-5xl font-bold mb-4">
//               {member.name}
//             </h2>

//             <h3 className="text-2xl font-semibold text-gray-700 mb-8">
//               ({member.role}, {member.company})
//             </h3>

//             <h4 className="text-2xl font-bold text-gray-800 mb-6">
//               A Visionary Leader Who Inspires Growth
//             </h4>

//             <p className="text-gray-700 leading-9 text-lg">
//               {member.description}
//             </p>
//           </div>

//           {/* Right Side Image */}
//           <div className="flex justify-center">
//             <div className="bg-white p-5 shadow-xl">
//               <img
//                 src={member.image}
//                 alt={member.name}
//                 className="w-full max-w-md h-[550px] object-cover"
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Footer */}
//     </section>
//   );
// }

///////////////////////////////////////////////////////////////

// import React from "react";
// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";

// const managementData = [
//   {
//     id: 1,
//     name: "Sandeep Mirmire",
//     role: "Founder",
//     company: "Principle ACS",
//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837787/sandeep_sir_i1obdb.png",
//   },

//   {
//     id: 2,
//     name: "CJ Pramod",
//     role: "Vice Chairman",
//     company: "Principle ACS",
//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837802/pramod_sir_jbumdn.png",
//   },

//   {
//     id: 3,
//     name: "R Senthil Kumar",
//     role: "Founder & MD",
//     company: "Principle ACS",
//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837821/Senthil_sir_gmfj1k.png",
//   },

//   {
//     id: 4,
//     name: "Vibhor Jain",
//     role: "Academic Advisor",
//     company: "Principle ACS",
//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837834/vibhor_sir_binhpr.png",
//   },
// ];

// export default function ManagementPage() {
//   const navigate = useNavigate();

//   // Separate Sandeep card
//   const sandeep = managementData.find((item) => item.id === 1);

//   // Remaining cards
//   const otherMembers = managementData.filter((item) => item.id !== 1);

//   return (
//     <section className="bg-gray-100 min-h-screen py-12">
//       <div className="max-w-7xl mx-auto px-6">
//         {/* Title */}
//         <div className="text-center mb-14">
//           <h1 className="text-5xl font-bold text-gray-800">
//             Principle ACS Leadership Team
//           </h1>

//           <p className="text-gray-600 mt-4">
//             Meet our experienced leaders and visionaries
//           </p>
//         </div>

//         {/* Sandeep Featured Card */}
//         {sandeep && (
//           <motion.div
//             whileHover={{ scale: 1.02 }}
//             onClick={() => navigate(`/message/${sandeep.id}`)}
//             className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer mb-14"
//           >
//             <div className="grid md:grid-cols-2 items-center">
//               <img
//                 src={sandeep.image}
//                 alt={sandeep.name}
//                 className="w-full h-[500px] object-cover"
//               />

//               <div className="p-10">
//                 <p className="text-[#f58220] font-semibold text-xl mb-2">
//                   Featured Leader
//                 </p>

//                 <h2 className="text-5xl font-bold text-gray-800 mb-4">
//                   {sandeep.name}
//                 </h2>

//                 <h3 className="text-2xl text-gray-600 mb-4">{sandeep.role}</h3>

//                 <p className="text-gray-500 text-lg">{sandeep.company}</p>

//                 <button className="mt-8 px-6 py-3 bg-[#f58220] text-white rounded-md hover:bg-orange-600">
//                   Read Message
//                 </button>
//               </div>
//             </div>
//           </motion.div>
//         )}

//         {/* Other Members */}
//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {otherMembers.map((member) => (
//             <motion.div
//               key={member.id}
//               whileHover={{
//                 scale: 1.05,
//               }}
//               onClick={() => navigate(`/message/${member.id}`)}
//               className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer"
//             >
//               <img
//                 src={member.image}
//                 alt={member.name}
//                 className="w-full h-[300px] object-cover"
//               />

//               <div className="p-6">
//                 <h2 className="text-2xl font-bold text-gray-800">
//                   {member.name}
//                 </h2>

//                 <p className="text-gray-600 mt-2">{member.role}</p>

//                 <p className="text-gray-500 mt-2">{member.company}</p>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
