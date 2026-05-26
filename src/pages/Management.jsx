// //////////////////////////////////////////////////////////

// import React from "react";
// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";

// const managementData = [
//   {
//     id: 1,
//     name: "Sandeep Mirmire",
//     role: "Director",
//     company: "Principle ACS",
//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837787/sandeep_sir_i1obdb.png",
//   },

//   {
//     id: 2,
//     name: "CJ Pramod",
//     role: "",
//     company: "Principle ACS",
//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837802/pramod_sir_jbumdn.png",
//   },

//   {
//     id: 3,
//     name: "R Senthil Kumar",
//     role: "",
//     company: "Principle ACS",
//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837821/Senthil_sir_gmfj1k.png",
//   },

//   {
//     id: 4,
//     name: "Vibhor Jain",
//     role: "",
//     company: "Principle ACS",
//     image:
//       "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837834/vibhor_sir_binhpr.png",
//   },
// ];

// export default function Management() {
//   const navigate = useNavigate();

//   return (
//     <section className="bg-[#83c9f2] pt-36 pb-14 px-4 min-h-screen">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         {/* <div className="bg-[#ffffff] h-[250px] flex items-center px-10 mb-10 rounded-sm shadow-md">
//           <h2 className="text-black text-4xl font-bold tracking-wide">
//             Principle ACS Leadership & Core Team
//           </h2>
//           <h5>
//             Our Core Team comprises highly experienced structural engineering
//             experts, project managers, and business visionaries with extensive
//             industry experience, a proven track record, and a strong portfolio
//             of satisfied clients. In a short span of time, the team has
//             strengthened its presence in the Telecom sector by serving both
//             national and international clients. The team is also actively
//             involved in exciting projects across the Renewable Energy, Building,
//             and Industrial sectors. Meet our Core Team — driven by strong
//             values, with a dedicated focus on customer commitment and
//             excellence.
//           </h5>
//         </div> */}
//         <div className="bg-[#ffffff] min-h-[250px] flex flex-col justify-center px-10 py-8 mb-10 rounded-sm shadow-md">
//           <h2 className="text-black text-4xl font-bold tracking-wide mb-6">
//             Principle ACS Leadership & Core Team
//           </h2>

//           <h5 className="text-gray-700 text-lg leading-8">
//             Our Core Team comprises highly experienced structural engineering
//             experts, project managers, and business visionaries with extensive
//             industry experience, a proven track record, and a strong portfolio
//             of satisfied clients. In a short span of time, the team has
//             strengthened its presence in the Telecom sector by serving both
//             national and international clients. The team is also actively
//             involved in exciting projects across the Renewable Energy, Building,
//             and Industrial sectors. Meet our Core Team — driven by strong
//             values, with a dedicated focus on customer commitment and
//             excellence.
//           </h5>
//         </div>

//         {/* Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
//           {managementData.map((member, index) => (
//             <motion.div
//               key={member.id}
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{
//                 duration: 0.5,
//                 delay: index * 0.1,
//               }}
//               viewport={{ once: true }}
//               className="bg-white border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300"
//             >
//               {/* Image */}
//               <div className="overflow-hidden">
//                 <img
//                   src={member.image}
//                   alt={member.name}
//                   className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-500"
//                 />
//               </div>

//               {/* Content */}
//               <div className="text-center px-4 py-6">
//                 <h3 className="text-[22px] font-semibold text-gray-800 mb-1">
//                   {member.name}
//                 </h3>

//                 <p className="text-gray-600 text-sm mb-1">{member.role}</p>

//                 <p className="text-gray-500 text-xs mb-5">{member.company}</p>

//                 <button
//                   onClick={() => navigate(`/message/${member.id}`)}
//                   className="bg-[#f5b400] hover:bg-[#e0a200] text-black text-sm font-semibold px-6 py-2 transition-all duration-300"
//                 >
//                   View Message
//                 </button>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
/////////////////////////////////////////////////////////////////

import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const managementData = [
  {
    id: 1,
    name: "Sandeep Mirmire",
    role: "Director",
    company: "Principle ACS",
    image:
      "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837787/sandeep_sir_i1obdb.png",
  },
  {
    id: 2,
    name: "CJ Pramod",
    role: "Marketing Head",
    company: "Principle ACS",
    image:
      "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837802/pramod_sir_jbumdn.png",
  },
  {
    id: 3,
    name: "R Senthil Kumar",
    role: "Finance Head",
    company: "Principle ACS",
    image:
      "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837821/Senthil_sir_gmfj1k.png",
  },
  {
    id: 4,
    name: "Vibhor Jain",
    role: "Operations Head",
    company: "Principle ACS",
    image:
      "https://res.cloudinary.com/dejdlbimm/image/upload/v1778837834/vibhor_sir_binhpr.png",
  },
  {
    id: 5,
    name: "M Phani Mohan",
    role: "Technical Head",
    company: "Principle ACS",
    image:
      "https://res.cloudinary.com/dejdlbimm/image/upload/v1779081523/Phani_Mohan_levv9n.png",
  },
];

export default function Management() {
  const navigate = useNavigate();

  // Separate Sandeep card
  const sandeep = managementData.find((member) => member.id === 1);

  // Remaining members
  const otherMembers = managementData.filter((member) => member.id !== 1);

  return (
    <section className="bg-[#83c9f2] pt-36 pb-14 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-[#ffffff] min-h-[250px] flex flex-col justify-center px-10 py-8 mb-10 rounded-sm shadow-md">
          <h2 className="text-black text-4xl font-bold tracking-wide mb-6">
            Principle ACS Leadership & Core Team
          </h2>

          <h5 className="text-gray-700 text-lg leading-8">
            Our Core Team comprises highly experienced structural engineering
            experts, project managers, and business visionaries with extensive
            industry experience, a proven track record, and a strong portfolio
            of satisfied clients. In a short span of time, the team has
            strengthened its presence in the Telecom sector by serving both
            national and international clients. The team is also actively
            involved in exciting projects across the Renewable Energy, Building,
            and Industrial sectors. Meet our Core Team driven by strong values,
            with a dedicated focus on customer commitment and excellence.
          </h5>
        </div>

        {/* Sandeep Individual Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white overflow-hidden shadow-xl mb-12 rounded-sm"
        >
          <div className="grid md:grid-cols-2">
            <div className="overflow-hidden">
              <img
                src={sandeep.image}
                alt={sandeep.name}
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="flex flex-col justify-center px-10 py-8">
              <p className="text-[#f5b400] font-semibold text-lg">
                Featured Leader
              </p>

              <h2 className="text-4xl font-bold mt-2">{sandeep.name}</h2>

              <p className="text-gray-600 mt-3">{sandeep.role}</p>

              <p className="text-gray-500 mt-2">{sandeep.company}</p>

              <button
                onClick={() => navigate(`/message/${sandeep.id}`)}
                className="bg-[#f5b400] hover:bg-[#e0a200] text-black font-semibold px-6 py-3 mt-6 w-fit rounded"
              >
                View Profile
              </button>
            </div>
          </div>
        </motion.div>

        {/* Remaining Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 rounded">
          {otherMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="bg-white border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              <div className="overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="text-center px-4 py-6">
                <h3 className="text-[22px] font-semibold text-gray-800 mb-1">
                  {member.name}
                </h3>

                <p className="text-gray-600 text-sm mb-1">{member.role}</p>

                <p className="text-gray-500 text-xs mb-5">{member.company}</p>

                <button
                  onClick={() => navigate(`/message/${member.id}`)}
                  className="bg-[#f5b400] hover:bg-[#e0a200] text-black text-sm font-semibold px-6 py-2 rounded"
                >
                  View Profile
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
