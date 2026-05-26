// // Navbar.jsx
// import React, { useState, useEffect } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { NAV_ITEMS } from "@/lib/constants";
// import { useTheme } from "@/lib/ThemeContext";
// import { Menu, X, Sun, Moon, Mail } from "lucide-react";
// import { motion, AnimatePresence } from "framer-motion";

// import {
//   Phone,
//   Clock,
//   ArrowUp,
//   Linkedin,
//   Youtube,
//   Instagram,
// } from "lucide-react";

// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const { theme, toggleTheme } = useTheme();
//   const location = useLocation();

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   useEffect(() => {
//     setMobileOpen(false);
//   }, [location.pathname]);

//   return (
//     <nav
//       className={`fixed p-6 top-0 left-0 right-0 z-50 transition-all duration-500 ${
//         scrolled
//           ? "bg-card/95 backdrop-blur-xl shadow-lg border-b border-border"
//           : "bg-transparent"
//       }`}
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6">
//         {/* Top bar */}
//         <div className="flex items-center justify-between h-16 lg:h-20">
//           {/* Logo */}
//           <Link to="/" className="flex items-center gap-2 shrink-0">
//             <div className="w-60 h-88 rounded-xl flex items-center justify-center">
//               {/* <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">}
//               {/* <span className="text-primary-foreground font-heading font-bold text-lg">
//                 P
//               </span> */}
//               <img src="https://res.cloudinary.com/dejdlbimm/image/upload/v1779105629/Pacs-1_ogikb8.png" />
//             </div>
//             {/* <div className="hidden sm:block">
//               <span
//                 className={`font-heading font-bold text-lg ${scrolled ? "text-foreground" : "text-white"}`}
//               >
//                 Principle <span className="text-primary">ACS</span>
//               </span>
//               <p
//                 className={`text-[10px] leading-tight ${scrolled ? "text-muted-foreground" : "text-white/70"}`}
//               >
//                 Audits, Engineering And Services
//               </p>
//             </div> */}
//           </Link>

//           {/* Desktop Nav */}
//           {/* <div className="hidden xl:flex items-center gap-1">
//             {NAV_ITEMS.map((item) => (
//               <Link
//                 key={item.path}
//                 to={item.path}
//                 className={`px-3 py-2 rounded-lg text-[13px] font-medium transition-all duration-300 ${
//                   location.pathname === item.path
//                     ? "bg-primary text-primary-foreground"
//                     : scrolled
//                       ? "text-foreground hover:bg-accent hover:text-accent-foreground"
//                       : "text-white/90 hover:text-white hover:bg-white/10"
//                 }`}
//               >
//                 {item.label}
//               </Link>
//             ))}
//           </div> */}

//           {/* Desktop Nav */}
//           {/* Desktop Nav */}
//           {/* <div className="hidden xl:flex flex-wrap justify-center w-[650px] gap-4">
//             {NAV_ITEMS.map((item, index) => (
//               <Link
//                 key={item.path}
//                 to={item.path}
//                 className={`${
//                   index < 4 ? "w-[140px]" : "w-[105px]"
//                 } text-center px-3 py-2 rounded-lg text-[13px] font-medium transition-all duration-300 ${
//                   location.pathname === item.path
//                     ? "bg-primary text-primary-foreground"
//                     : scrolled
//                       ? "text-foreground hover:bg-accent hover:text-accent-foreground"
//                       : "text-white/90 hover:text-white hover:bg-white/10"
//                 }`}
//               >
//                 {item.label}
//               </Link>
//             ))}
//           </div> */}

//           {/* Desktop Nav */}
//           <div className="hidden xl:flex justify-center">
//             <div className="grid grid-cols-5 gap-2 w-[700px]">
//               {NAV_ITEMS.map((item, index) => (
//                 <Link
//                   key={item.path}
//                   to={item.path}
//                   className={`${
//                     index === 4 ? "col-start-1" : ""
//                   } px-3 py-2 text-center rounded-lg text-[18px] font-medium transition-all duration-300 ${
//                     location.pathname === item.path
//                       ? "bg-primary text-primary-foreground"
//                       : scrolled
//                         ? "text-foreground hover:bg-accent hover:text-accent-foreground"
//                         : "text-white/90 hover:text-white hover:bg-white/10"
//                   }`}
//                 >
//                   {item.label}
//                 </Link>
//               ))}
//             </div>
//           </div>

//           {/* Right side */}
//           <div className="flex items-center gap-2">
//             {/* <button
//               onClick={toggleTheme}
//               className={`p-2 rounded-lg transition-all duration-300 ${
//                 scrolled
//                   ? "hover:bg-accent text-foreground"
//                   : "hover:bg-white/10 text-white"
//               }`}
//             >
//               {theme === "light" ? (
//                 <Moon className="w-5 h-5" />
//               ) : (
//                 <Sun className="w-5 h-5" />
//               )}
//             </button> */}
//             <Link
//               to="/contact"
//               className={`hidden sm:flex p-2 rounded-lg transition-all duration-300 ${
//                 scrolled
//                   ? "hover:bg-accent text-foreground"
//                   : "hover:bg-white/10 text-white"
//               }`}
//             >
//               {/* <Mail className="w-5 h-5" /> */}
//             </Link>

//             {/* //-------- social media links--------------// */}
//             <div className="flex items-center gap-3 mt-6">
//               {/* <svg
//                 viewBox="0 0 3364.7 3364.7"
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="#000000"
//               >
//                 <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
//                 <g
//                   id="SVGRepo_tracerCarrier"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                 ></g>
//                 <g id="SVGRepo_iconCarrier">
//                   <defs>
//                     <radialGradient
//                       id="0"
//                       cx="217.76"
//                       cy="3290.99"
//                       r="4271.92"
//                       gradientUnits="userSpaceOnUse"
//                     >
//                       <stop offset=".09" stop-color="#fa8f21"></stop>
//                       <stop offset=".78" stop-color="#d82d7e"></stop>
//                     </radialGradient>
//                     <radialGradient
//                       id="1"
//                       cx="2330.61"
//                       cy="3182.95"
//                       r="3759.33"
//                       gradientUnits="userSpaceOnUse"
//                     >
//                       <stop
//                         offset=".64"
//                         stop-color="#8c3aaa"
//                         stop-opacity="0"
//                       ></stop>
//                       <stop offset="1" stop-color="#8c3aaa"></stop>
//                     </radialGradient>
//                   </defs>
//                   <path
//                     d="M853.2,3352.8c-200.1-9.1-308.8-42.4-381.1-70.6-95.8-37.3-164.1-81.7-236-153.5S119.7,2988.6,82.6,2892.8c-28.2-72.3-61.5-181-70.6-381.1C2,2295.4,0,2230.5,0,1682.5s2.2-612.8,11.9-829.3C21,653.1,54.5,544.6,82.5,472.1,119.8,376.3,164.3,308,236,236c71.8-71.8,140.1-116.4,236-153.5C544.3,54.3,653,21,853.1,11.9,1069.5,2,1134.5,0,1682.3,0c548,0,612.8,2.2,829.3,11.9,200.1,9.1,308.6,42.6,381.1,70.6,95.8,37.1,164.1,81.7,236,153.5s116.2,140.2,153.5,236c28.2,72.3,61.5,181,70.6,381.1,9.9,216.5,11.9,281.3,11.9,829.3,0,547.8-2,612.8-11.9,829.3-9.1,200.1-42.6,308.8-70.6,381.1-37.3,95.8-81.7,164.1-153.5,235.9s-140.2,116.2-236,153.5c-72.3,28.2-181,61.5-381.1,70.6-216.3,9.9-281.3,11.9-829.3,11.9-547.8,0-612.8-1.9-829.1-11.9"
//                     fill="url(#0)"
//                   ></path>
//                   <path
//                     d="M853.2,3352.8c-200.1-9.1-308.8-42.4-381.1-70.6-95.8-37.3-164.1-81.7-236-153.5S119.7,2988.6,82.6,2892.8c-28.2-72.3-61.5-181-70.6-381.1C2,2295.4,0,2230.5,0,1682.5s2.2-612.8,11.9-829.3C21,653.1,54.5,544.6,82.5,472.1,119.8,376.3,164.3,308,236,236c71.8-71.8,140.1-116.4,236-153.5C544.3,54.3,653,21,853.1,11.9,1069.5,2,1134.5,0,1682.3,0c548,0,612.8,2.2,829.3,11.9,200.1,9.1,308.6,42.6,381.1,70.6,95.8,37.1,164.1,81.7,236,153.5s116.2,140.2,153.5,236c28.2,72.3,61.5,181,70.6,381.1,9.9,216.5,11.9,281.3,11.9,829.3,0,547.8-2,612.8-11.9,829.3-9.1,200.1-42.6,308.8-70.6,381.1-37.3,95.8-81.7,164.1-153.5,235.9s-140.2,116.2-236,153.5c-72.3,28.2-181,61.5-381.1,70.6-216.3,9.9-281.3,11.9-829.3,11.9-547.8,0-612.8-1.9-829.1-11.9"
//                     fill="url(#1)"
//                   ></path>
//                   <path
//                     d="M1269.25,1689.52c0-230.11,186.49-416.7,416.6-416.7s416.7,186.59,416.7,416.7-186.59,416.7-416.7,416.7-416.6-186.59-416.6-416.7m-225.26,0c0,354.5,287.36,641.86,641.86,641.86s641.86-287.36,641.86-641.86-287.36-641.86-641.86-641.86S1044,1335,1044,1689.52m1159.13-667.31a150,150,0,1,0,150.06-149.94h-0.06a150.07,150.07,0,0,0-150,149.94M1180.85,2707c-121.87-5.55-188.11-25.85-232.13-43-58.36-22.72-100-49.78-143.78-93.5s-70.88-85.32-93.5-143.68c-17.16-44-37.46-110.26-43-232.13-6.06-131.76-7.27-171.34-7.27-505.15s1.31-373.28,7.27-505.15c5.55-121.87,26-188,43-232.13,22.72-58.36,49.78-100,93.5-143.78s85.32-70.88,143.78-93.5c44-17.16,110.26-37.46,232.13-43,131.76-6.06,171.34-7.27,505-7.27S2059.13,666,2191,672c121.87,5.55,188,26,232.13,43,58.36,22.62,100,49.78,143.78,93.5s70.78,85.42,93.5,143.78c17.16,44,37.46,110.26,43,232.13,6.06,131.87,7.27,171.34,7.27,505.15s-1.21,373.28-7.27,505.15c-5.55,121.87-25.95,188.11-43,232.13-22.72,58.36-49.78,100-93.5,143.68s-85.42,70.78-143.78,93.5c-44,17.16-110.26,37.46-232.13,43-131.76,6.06-171.34,7.27-505.15,7.27s-373.28-1.21-505-7.27M1170.5,447.09c-133.07,6.06-224,27.16-303.41,58.06-82.19,31.91-151.86,74.72-221.43,144.18S533.39,788.47,501.48,870.76c-30.9,79.46-52,170.34-58.06,303.41-6.16,133.28-7.57,175.89-7.57,515.35s1.41,382.07,7.57,515.35c6.06,133.08,27.16,223.95,58.06,303.41,31.91,82.19,74.62,152,144.18,221.43s139.14,112.18,221.43,144.18c79.56,30.9,170.34,52,303.41,58.06,133.35,6.06,175.89,7.57,515.35,7.57s382.07-1.41,515.35-7.57c133.08-6.06,223.95-27.16,303.41-58.06,82.19-32,151.86-74.72,221.43-144.18s112.18-139.24,144.18-221.43c30.9-79.46,52.1-170.34,58.06-303.41,6.06-133.38,7.47-175.89,7.47-515.35s-1.41-382.07-7.47-515.35c-6.06-133.08-27.16-224-58.06-303.41-32-82.19-74.72-151.86-144.18-221.43S2586.8,537.06,2504.71,505.15c-79.56-30.9-170.44-52.1-303.41-58.06C2068,441,2025.41,439.52,1686,439.52s-382.1,1.41-515.45,7.57"
//                     fill="#ffffff"
//                   ></path>
//                 </g>
//               </svg>

//               <svg
//                 viewBox="0 0 16 16"
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="none"
//               >
//                 <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
//                 <g
//                   id="SVGRepo_tracerCarrier"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                 ></g>
//                 <g id="SVGRepo_iconCarrier">
//                   <path
//                     fill="#0A66C2"
//                     d="M12.225 12.225h-1.778V9.44c0-.664-.012-1.519-.925-1.519-.926 0-1.068.724-1.068 1.47v2.834H6.676V6.498h1.707v.783h.024c.348-.594.996-.95 1.684-.925 1.802 0 2.135 1.185 2.135 2.728l-.001 3.14zM4.67 5.715a1.037 1.037 0 01-1.032-1.031c0-.566.466-1.032 1.032-1.032.566 0 1.031.466 1.032 1.032 0 .566-.466 1.032-1.032 1.032zm.889 6.51h-1.78V6.498h1.78v5.727zM13.11 2H2.885A.88.88 0 002 2.866v10.268a.88.88 0 00.885.866h10.226a.882.882 0 00.889-.866V2.865a.88.88 0 00-.889-.864z"
//                   ></path>
//                 </g>
//               </svg>

//               <svg
//                 viewBox="0 -7 48 48"
//                 version="1.1"
//                 xmlns="http://www.w3.org/2000/svg"
//                 xmlns:xlink="http://www.w3.org/1999/xlink"
//                 fill="#000000"
//               >
//                 <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
//                 <g
//                   id="SVGRepo_tracerCarrier"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                 ></g>
//                 <g id="SVGRepo_iconCarrier">
//                   {" "}
//                   <title>Youtube-color</title> <desc>Created with Sketch.</desc>{" "}
//                   <defs> </defs>{" "}
//                   <g
//                     id="Icons"
//                     stroke="none"
//                     stroke-width="1"
//                     fill="none"
//                     fill-rule="evenodd"
//                   >
//                     {" "}
//                     <g
//                       id="Color-"
//                       transform="translate(-200.000000, -368.000000)"
//                       fill="#CE1312"
//                     >
//                       {" "}
//                       <path
//                         d="M219.044,391.269916 L219.0425,377.687742 L232.0115,384.502244 L219.044,391.269916 Z M247.52,375.334163 C247.52,375.334163 247.0505,372.003199 245.612,370.536366 C243.7865,368.610299 241.7405,368.601235 240.803,368.489448 C234.086,368 224.0105,368 224.0105,368 L223.9895,368 C223.9895,368 213.914,368 207.197,368.489448 C206.258,368.601235 204.2135,368.610299 202.3865,370.536366 C200.948,372.003199 200.48,375.334163 200.48,375.334163 C200.48,375.334163 200,379.246723 200,383.157773 L200,386.82561 C200,390.73817 200.48,394.64922 200.48,394.64922 C200.48,394.64922 200.948,397.980184 202.3865,399.447016 C204.2135,401.373084 206.612,401.312658 207.68,401.513574 C211.52,401.885191 224,402 224,402 C224,402 234.086,401.984894 240.803,401.495446 C241.7405,401.382148 243.7865,401.373084 245.612,399.447016 C247.0505,397.980184 247.52,394.64922 247.52,394.64922 C247.52,394.64922 248,390.73817 248,386.82561 L248,383.157773 C248,379.246723 247.52,375.334163 247.52,375.334163 L247.52,375.334163 Z"
//                         id="Youtube"
//                       >
//                         {" "}
//                       </path>{" "}
//                     </g>{" "}
//                   </g>{" "}
//                 </g>
//               </svg>

//               <svg
//                 viewBox="0 0 32 32"
//                 data-name="Layer 1"
//                 id="Layer_1"
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="#000000"
//               >
//                 <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
//                 <g
//                   id="SVGRepo_tracerCarrier"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                 ></g>
//                 <g id="SVGRepo_iconCarrier">
//                   <path
//                     d="M16.58,19.1068l-12.69-8.0757A3,3,0,0,1,7.1109,5.97l9.31,5.9243L24.78,6.0428A3,3,0,0,1,28.22,10.9579Z"
//                     fill="#ea4435"
//                   ></path>
//                   <path
//                     d="M25.5,5.5h4a0,0,0,0,1,0,0v18a3,3,0,0,1-3,3h0a3,3,0,0,1-3-3V7.5a2,2,0,0,1,2-2Z"
//                     fill="#00ac47"
//                     transform="translate(53.0001 32.0007) rotate(180)"
//                   ></path>
//                   <path
//                     d="M29.4562,8.0656c-.0088-.06-.0081-.1213-.0206-.1812-.0192-.0918-.0549-.1766-.0823-.2652a2.9312,2.9312,0,0,0-.0958-.2993c-.02-.0475-.0508-.0892-.0735-.1354A2.9838,2.9838,0,0,0,28.9686,6.8c-.04-.0581-.09-.1076-.1342-.1626a3.0282,3.0282,0,0,0-.2455-.2849c-.0665-.0647-.1423-.1188-.2146-.1771a3.02,3.02,0,0,0-.24-.1857c-.0793-.0518-.1661-.0917-.25-.1359-.0884-.0461-.175-.0963-.267-.1331-.0889-.0358-.1837-.0586-.2766-.0859s-.1853-.06-.2807-.0777a3.0543,3.0543,0,0,0-.357-.036c-.0759-.0053-.1511-.0186-.2273-.018a2.9778,2.9778,0,0,0-.4219.0425c-.0563.0084-.113.0077-.1689.0193a33.211,33.211,0,0,0-.5645.178c-.0515.022-.0966.0547-.1465.0795A2.901,2.901,0,0,0,23.5,8.5v5.762l4.72-3.3043a2.8878,2.8878,0,0,0,1.2359-2.8923Z"
//                     fill="#ffba00"
//                   ></path>
//                   <path
//                     d="M5.5,5.5h0a3,3,0,0,1,3,3v18a0,0,0,0,1,0,0h-4a2,2,0,0,1-2-2V8.5a3,3,0,0,1,3-3Z"
//                     fill="#4285f4"
//                   ></path>
//                   <path
//                     d="M2.5439,8.0656c.0088-.06.0081-.1213.0206-.1812.0192-.0918.0549-.1766.0823-.2652A2.9312,2.9312,0,0,1,2.7426,7.32c.02-.0475.0508-.0892.0736-.1354A2.9719,2.9719,0,0,1,3.0316,6.8c.04-.0581.09-.1076.1342-.1626a3.0272,3.0272,0,0,1,.2454-.2849c.0665-.0647.1423-.1188.2147-.1771a3.0005,3.0005,0,0,1,.24-.1857c.0793-.0518.1661-.0917.25-.1359A2.9747,2.9747,0,0,1,4.3829,5.72c.089-.0358.1838-.0586.2766-.0859s.1853-.06.2807-.0777a3.0565,3.0565,0,0,1,.357-.036c.076-.0053.1511-.0186.2273-.018a2.9763,2.9763,0,0,1,.4219.0425c.0563.0084.113.0077.169.0193a2.9056,2.9056,0,0,1,.286.0888,2.9157,2.9157,0,0,1,.2785.0892c.0514.022.0965.0547.1465.0795a2.9745,2.9745,0,0,1,.3742.21A2.9943,2.9943,0,0,1,8.5,8.5v5.762L3.78,10.9579A2.8891,2.8891,0,0,1,2.5439,8.0656Z"
//                     fill="#c52528"
//                   ></path>
//                 </g>
//               </svg> */}
//               {/* {[
//                 ,
//                 // { icon: Linkedin, href: "https://linkedin.com" },
//                 // { icon: Youtube, href: "https://youtube.com" },
//                 // { icon: Instagram, href: "https://instagram.com" },
//                 { icon: Mail, href: "mailto:info@principleacs.com" },
//               ].map(({ icon: Icon, href }, i) => (
//                 <a
//                   key={i}
//                   href={href}
//                   className="w-9 h-9 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-all duration-300"
//                 >
//                   <Icon className="w-4 h-4" />
//                 </a>
//               ))} */}
//             </div>

//             {/* Mobile hamburger */}
//             <button
//               onClick={() => setMobileOpen(!mobileOpen)}
//               className={`xl:hidden p-2 rounded-lg transition-all duration-300 ${
//                 scrolled
//                   ? "hover:bg-accent text-foreground"
//                   : "hover:bg-white/10 text-white"
//               }`}
//             >
//               {mobileOpen ? (
//                 <X className="w-6 h-6" />
//               ) : (
//                 <Menu className="w-6 h-6" />
//               )}
//             </button>
//           </div>

//           <svg
//             viewBox="0 0 3364.7 3364.7"
//             xmlns="http://www.w3.org/2000/svg"
//             fill="#000000"
//           >
//             <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
//             <g
//               id="SVGRepo_tracerCarrier"
//               stroke-linecap="round"
//               stroke-linejoin="round"
//             ></g>
//             <g id="SVGRepo_iconCarrier">
//               <defs>
//                 <radialGradient
//                   id="0"
//                   cx="217.76"
//                   cy="3290.99"
//                   r="4271.92"
//                   gradientUnits="userSpaceOnUse"
//                 >
//                   <stop offset=".09" stop-color="#fa8f21"></stop>
//                   <stop offset=".78" stop-color="#d82d7e"></stop>
//                 </radialGradient>
//                 <radialGradient
//                   id="1"
//                   cx="2330.61"
//                   cy="3182.95"
//                   r="3759.33"
//                   gradientUnits="userSpaceOnUse"
//                 >
//                   <stop
//                     offset=".64"
//                     stop-color="#8c3aaa"
//                     stop-opacity="0"
//                   ></stop>
//                   <stop offset="1" stop-color="#8c3aaa"></stop>
//                 </radialGradient>
//               </defs>
//               <path
//                 d="M853.2,3352.8c-200.1-9.1-308.8-42.4-381.1-70.6-95.8-37.3-164.1-81.7-236-153.5S119.7,2988.6,82.6,2892.8c-28.2-72.3-61.5-181-70.6-381.1C2,2295.4,0,2230.5,0,1682.5s2.2-612.8,11.9-829.3C21,653.1,54.5,544.6,82.5,472.1,119.8,376.3,164.3,308,236,236c71.8-71.8,140.1-116.4,236-153.5C544.3,54.3,653,21,853.1,11.9,1069.5,2,1134.5,0,1682.3,0c548,0,612.8,2.2,829.3,11.9,200.1,9.1,308.6,42.6,381.1,70.6,95.8,37.1,164.1,81.7,236,153.5s116.2,140.2,153.5,236c28.2,72.3,61.5,181,70.6,381.1,9.9,216.5,11.9,281.3,11.9,829.3,0,547.8-2,612.8-11.9,829.3-9.1,200.1-42.6,308.8-70.6,381.1-37.3,95.8-81.7,164.1-153.5,235.9s-140.2,116.2-236,153.5c-72.3,28.2-181,61.5-381.1,70.6-216.3,9.9-281.3,11.9-829.3,11.9-547.8,0-612.8-1.9-829.1-11.9"
//                 fill="url(#0)"
//               ></path>
//               <path
//                 d="M853.2,3352.8c-200.1-9.1-308.8-42.4-381.1-70.6-95.8-37.3-164.1-81.7-236-153.5S119.7,2988.6,82.6,2892.8c-28.2-72.3-61.5-181-70.6-381.1C2,2295.4,0,2230.5,0,1682.5s2.2-612.8,11.9-829.3C21,653.1,54.5,544.6,82.5,472.1,119.8,376.3,164.3,308,236,236c71.8-71.8,140.1-116.4,236-153.5C544.3,54.3,653,21,853.1,11.9,1069.5,2,1134.5,0,1682.3,0c548,0,612.8,2.2,829.3,11.9,200.1,9.1,308.6,42.6,381.1,70.6,95.8,37.1,164.1,81.7,236,153.5s116.2,140.2,153.5,236c28.2,72.3,61.5,181,70.6,381.1,9.9,216.5,11.9,281.3,11.9,829.3,0,547.8-2,612.8-11.9,829.3-9.1,200.1-42.6,308.8-70.6,381.1-37.3,95.8-81.7,164.1-153.5,235.9s-140.2,116.2-236,153.5c-72.3,28.2-181,61.5-381.1,70.6-216.3,9.9-281.3,11.9-829.3,11.9-547.8,0-612.8-1.9-829.1-11.9"
//                 fill="url(#1)"
//               ></path>
//               <path
//                 d="M1269.25,1689.52c0-230.11,186.49-416.7,416.6-416.7s416.7,186.59,416.7,416.7-186.59,416.7-416.7,416.7-416.6-186.59-416.6-416.7m-225.26,0c0,354.5,287.36,641.86,641.86,641.86s641.86-287.36,641.86-641.86-287.36-641.86-641.86-641.86S1044,1335,1044,1689.52m1159.13-667.31a150,150,0,1,0,150.06-149.94h-0.06a150.07,150.07,0,0,0-150,149.94M1180.85,2707c-121.87-5.55-188.11-25.85-232.13-43-58.36-22.72-100-49.78-143.78-93.5s-70.88-85.32-93.5-143.68c-17.16-44-37.46-110.26-43-232.13-6.06-131.76-7.27-171.34-7.27-505.15s1.31-373.28,7.27-505.15c5.55-121.87,26-188,43-232.13,22.72-58.36,49.78-100,93.5-143.78s85.32-70.88,143.78-93.5c44-17.16,110.26-37.46,232.13-43,131.76-6.06,171.34-7.27,505-7.27S2059.13,666,2191,672c121.87,5.55,188,26,232.13,43,58.36,22.62,100,49.78,143.78,93.5s70.78,85.42,93.5,143.78c17.16,44,37.46,110.26,43,232.13,6.06,131.87,7.27,171.34,7.27,505.15s-1.21,373.28-7.27,505.15c-5.55,121.87-25.95,188.11-43,232.13-22.72,58.36-49.78,100-93.5,143.68s-85.42,70.78-143.78,93.5c-44,17.16-110.26,37.46-232.13,43-131.76,6.06-171.34,7.27-505.15,7.27s-373.28-1.21-505-7.27M1170.5,447.09c-133.07,6.06-224,27.16-303.41,58.06-82.19,31.91-151.86,74.72-221.43,144.18S533.39,788.47,501.48,870.76c-30.9,79.46-52,170.34-58.06,303.41-6.16,133.28-7.57,175.89-7.57,515.35s1.41,382.07,7.57,515.35c6.06,133.08,27.16,223.95,58.06,303.41,31.91,82.19,74.62,152,144.18,221.43s139.14,112.18,221.43,144.18c79.56,30.9,170.34,52,303.41,58.06,133.35,6.06,175.89,7.57,515.35,7.57s382.07-1.41,515.35-7.57c133.08-6.06,223.95-27.16,303.41-58.06,82.19-32,151.86-74.72,221.43-144.18s112.18-139.24,144.18-221.43c30.9-79.46,52.1-170.34,58.06-303.41,6.06-133.38,7.47-175.89,7.47-515.35s-1.41-382.07-7.47-515.35c-6.06-133.08-27.16-224-58.06-303.41-32-82.19-74.72-151.86-144.18-221.43S2586.8,537.06,2504.71,505.15c-79.56-30.9-170.44-52.1-303.41-58.06C2068,441,2025.41,439.52,1686,439.52s-382.1,1.41-515.45,7.57"
//                 fill="#ffffff"
//               ></path>
//             </g>
//           </svg>

//           <svg
//             viewBox="0 0 16 16"
//             xmlns="http://www.w3.org/2000/svg"
//             fill="none"
//           >
//             <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
//             <g
//               id="SVGRepo_tracerCarrier"
//               stroke-linecap="round"
//               stroke-linejoin="round"
//             ></g>
//             <g id="SVGRepo_iconCarrier">
//               <path
//                 fill="#0A66C2"
//                 d="M12.225 12.225h-1.778V9.44c0-.664-.012-1.519-.925-1.519-.926 0-1.068.724-1.068 1.47v2.834H6.676V6.498h1.707v.783h.024c.348-.594.996-.95 1.684-.925 1.802 0 2.135 1.185 2.135 2.728l-.001 3.14zM4.67 5.715a1.037 1.037 0 01-1.032-1.031c0-.566.466-1.032 1.032-1.032.566 0 1.031.466 1.032 1.032 0 .566-.466 1.032-1.032 1.032zm.889 6.51h-1.78V6.498h1.78v5.727zM13.11 2H2.885A.88.88 0 002 2.866v10.268a.88.88 0 00.885.866h10.226a.882.882 0 00.889-.866V2.865a.88.88 0 00-.889-.864z"
//               ></path>
//             </g>
//           </svg>

//           <svg
//             viewBox="0 -7 48 48"
//             version="1.1"
//             xmlns="http://www.w3.org/2000/svg"
//             xmlns:xlink="http://www.w3.org/1999/xlink"
//             fill="#000000"
//           >
//             <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
//             <g
//               id="SVGRepo_tracerCarrier"
//               stroke-linecap="round"
//               stroke-linejoin="round"
//             ></g>
//             <g id="SVGRepo_iconCarrier">
//               {" "}
//               <title>Youtube-color</title> <desc>Created with Sketch.</desc>{" "}
//               <defs> </defs>{" "}
//               <g
//                 id="Icons"
//                 stroke="none"
//                 stroke-width="1"
//                 fill="none"
//                 fill-rule="evenodd"
//               >
//                 {" "}
//                 <g
//                   id="Color-"
//                   transform="translate(-200.000000, -368.000000)"
//                   fill="#CE1312"
//                 >
//                   {" "}
//                   <path
//                     d="M219.044,391.269916 L219.0425,377.687742 L232.0115,384.502244 L219.044,391.269916 Z M247.52,375.334163 C247.52,375.334163 247.0505,372.003199 245.612,370.536366 C243.7865,368.610299 241.7405,368.601235 240.803,368.489448 C234.086,368 224.0105,368 224.0105,368 L223.9895,368 C223.9895,368 213.914,368 207.197,368.489448 C206.258,368.601235 204.2135,368.610299 202.3865,370.536366 C200.948,372.003199 200.48,375.334163 200.48,375.334163 C200.48,375.334163 200,379.246723 200,383.157773 L200,386.82561 C200,390.73817 200.48,394.64922 200.48,394.64922 C200.48,394.64922 200.948,397.980184 202.3865,399.447016 C204.2135,401.373084 206.612,401.312658 207.68,401.513574 C211.52,401.885191 224,402 224,402 C224,402 234.086,401.984894 240.803,401.495446 C241.7405,401.382148 243.7865,401.373084 245.612,399.447016 C247.0505,397.980184 247.52,394.64922 247.52,394.64922 C247.52,394.64922 248,390.73817 248,386.82561 L248,383.157773 C248,379.246723 247.52,375.334163 247.52,375.334163 L247.52,375.334163 Z"
//                     id="Youtube"
//                   >
//                     {" "}
//                   </path>{" "}
//                 </g>{" "}
//               </g>{" "}
//             </g>
//           </svg>

//           <svg
//             viewBox="0 0 32 32"
//             data-name="Layer 1"
//             id="Layer_1"
//             xmlns="http://www.w3.org/2000/svg"
//             fill="#000000"
//           >
//             <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
//             <g
//               id="SVGRepo_tracerCarrier"
//               stroke-linecap="round"
//               stroke-linejoin="round"
//             ></g>
//             <g id="SVGRepo_iconCarrier">
//               <path
//                 d="M16.58,19.1068l-12.69-8.0757A3,3,0,0,1,7.1109,5.97l9.31,5.9243L24.78,6.0428A3,3,0,0,1,28.22,10.9579Z"
//                 fill="#ea4435"
//               ></path>
//               <path
//                 d="M25.5,5.5h4a0,0,0,0,1,0,0v18a3,3,0,0,1-3,3h0a3,3,0,0,1-3-3V7.5a2,2,0,0,1,2-2Z"
//                 fill="#00ac47"
//                 transform="translate(53.0001 32.0007) rotate(180)"
//               ></path>
//               <path
//                 d="M29.4562,8.0656c-.0088-.06-.0081-.1213-.0206-.1812-.0192-.0918-.0549-.1766-.0823-.2652a2.9312,2.9312,0,0,0-.0958-.2993c-.02-.0475-.0508-.0892-.0735-.1354A2.9838,2.9838,0,0,0,28.9686,6.8c-.04-.0581-.09-.1076-.1342-.1626a3.0282,3.0282,0,0,0-.2455-.2849c-.0665-.0647-.1423-.1188-.2146-.1771a3.02,3.02,0,0,0-.24-.1857c-.0793-.0518-.1661-.0917-.25-.1359-.0884-.0461-.175-.0963-.267-.1331-.0889-.0358-.1837-.0586-.2766-.0859s-.1853-.06-.2807-.0777a3.0543,3.0543,0,0,0-.357-.036c-.0759-.0053-.1511-.0186-.2273-.018a2.9778,2.9778,0,0,0-.4219.0425c-.0563.0084-.113.0077-.1689.0193a33.211,33.211,0,0,0-.5645.178c-.0515.022-.0966.0547-.1465.0795A2.901,2.901,0,0,0,23.5,8.5v5.762l4.72-3.3043a2.8878,2.8878,0,0,0,1.2359-2.8923Z"
//                 fill="#ffba00"
//               ></path>
//               <path
//                 d="M5.5,5.5h0a3,3,0,0,1,3,3v18a0,0,0,0,1,0,0h-4a2,2,0,0,1-2-2V8.5a3,3,0,0,1,3-3Z"
//                 fill="#4285f4"
//               ></path>
//               <path
//                 d="M2.5439,8.0656c.0088-.06.0081-.1213.0206-.1812.0192-.0918.0549-.1766.0823-.2652A2.9312,2.9312,0,0,1,2.7426,7.32c.02-.0475.0508-.0892.0736-.1354A2.9719,2.9719,0,0,1,3.0316,6.8c.04-.0581.09-.1076.1342-.1626a3.0272,3.0272,0,0,1,.2454-.2849c.0665-.0647.1423-.1188.2147-.1771a3.0005,3.0005,0,0,1,.24-.1857c.0793-.0518.1661-.0917.25-.1359A2.9747,2.9747,0,0,1,4.3829,5.72c.089-.0358.1838-.0586.2766-.0859s.1853-.06.2807-.0777a3.0565,3.0565,0,0,1,.357-.036c.076-.0053.1511-.0186.2273-.018a2.9763,2.9763,0,0,1,.4219.0425c.0563.0084.113.0077.169.0193a2.9056,2.9056,0,0,1,.286.0888,2.9157,2.9157,0,0,1,.2785.0892c.0514.022.0965.0547.1465.0795a2.9745,2.9745,0,0,1,.3742.21A2.9943,2.9943,0,0,1,8.5,8.5v5.762L3.78,10.9579A2.8891,2.8891,0,0,1,2.5439,8.0656Z"
//                 fill="#c52528"
//               ></path>
//             </g>
//           </svg>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {mobileOpen && (
//           <motion.div
//             initial={{ opacity: 0, height: 0 }}
//             animate={{ opacity: 1, height: "auto" }}
//             exit={{ opacity: 0, height: 0 }}
//             className="xl:hidden bg-card/98 backdrop-blur-xl border-b border-border overflow-hidden"
//           >
//             <div className="bg-white px-4 py-4 space-y-1">
//               {NAV_ITEMS.map((item) => (
//                 <Link
//                   key={item.path}
//                   to={item.path}
//                   className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
//                     location.pathname === item.path
//                       ? "bg-primary text-primary-foreground"
//                       : "text-foreground hover:bg-accent"
//                   }`}
//                 >
//                   {item.label}
//                 </Link>
//               ))}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// }

// Navbar.jsx
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { NAV_ITEMS } from "@/lib/constants";
import { useTheme } from "@/lib/ThemeContext";
import {
  Menu,
  X,
  Sun,
  Moon,
  Mail,
  Linkedin,
  Youtube,
  Instagram,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // ===== Social links add/edit here =====
  const socialLinks = [
    {
      icon: Linkedin,
      href: "https://linkedin.com/company/principleacs",
    },
    {
      icon: Youtube,
      href: "https://youtube.com/@principleacs",
    },
    {
      icon: Instagram,
      href: "https://instagram.com/principleacs",
    },
    {
      icon: Mail,
      href: "mailto:info@principleacs.com",
    },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 p-6 transition-all duration-500 ${
        scrolled
          ? "bg-card/95 backdrop-blur-xl shadow-lg border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <img
              src="https://res.cloudinary.com/dejdlbimm/image/upload/v1779105629/Pacs-1_ogikb8.png"
              alt="Logo"
              className="w-40 md:w-52 object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden xl:flex justify-center flex-1">
            <div className="grid grid-cols-5 gap-2 w-[700px]">
              {NAV_ITEMS.map((item, index) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`${
                    index === 5 ? "col-start-1" : ""
                  } px-3 py-2 text-center rounded-lg text-sm font-medium transition-all duration-300 ${
                    location.pathname === item.path
                      ? "bg-primary text-primary-foreground"
                      : scrolled
                        ? "text-foreground hover:bg-accent"
                        : "text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Theme button */}
            {/* Enable if needed */}
            {/* 
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg ${
                scrolled
                  ? "text-black hover:bg-gray-100"
                  : "text-white hover:bg-white/10"
              }`}
            >
              {theme === "light" ? (
                <Moon size={18}/>
              ) : (
                <Sun size={18}/>
              )}
            </button>
            */}

            {/* Social icons */}
            {/* <div className="hidden md:flex items-center gap-2">
              {socialLinks.map(({ icon: Icon, href }, index) => (
                <a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                    scrolled
                      ? "bg-gray-100 text-black hover:bg-primary hover:text-white"
                      : "bg-white/10 text-white hover:bg-primary"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div> */}

            {/* Social Icons */}
            {/* Social Icons - Desktop + Mobile */}
            <div className="flex items-center gap-2">
              {[
                {
                  href: "https://instagram.com/yourpage",
                  img: "https://cdn-icons-png.flaticon.com/512/2111/2111463.png",
                  alt: "Instagram",
                },
                {
                  href: "https://linkedin.com/company/yourcompany",
                  img: "https://cdn-icons-png.flaticon.com/512/3536/3536505.png",
                  alt: "LinkedIn",
                },
                {
                  href: "https://youtube.com/@yourchannel",
                  img: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png",
                  alt: "YouTube",
                },
                {
                  href: "mailto:info@principleacs.com",
                  img: "https://cdn-icons-png.flaticon.com/512/732/732200.png",
                  alt: "Mail",
                },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`
        w-8 h-8 md:w-10 md:h-10
        rounded-full
        flex items-center justify-center
        bg-white
        shadow-md
        hover:scale-110
        transition-all duration-300
      `}
                >
                  <img
                    src={item.img}
                    alt={item.alt}
                    className="w-4 h-4 md:w-5 md:h-5 object-contain"
                  />
                </a>
              ))}
            </div>
            {/* <div className="hidden md:flex items-center gap-3">
              {[
                {
                  href: "https://instagram.com/yourpage",
                  img: "https://cdn-icons-png.flaticon.com/512/2111/2111463.png",
                  alt: "Instagram",
                },
                {
                  href: "https://linkedin.com/company/yourcompany",
                  img: "https://cdn-icons-png.flaticon.com/512/3536/3536505.png",
                  alt: "LinkedIn",
                },
                {
                  href: "https://youtube.com/@yourchannel",
                  img: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png",
                  alt: "Youtube",
                },
                {
                  href: "mailto:info@principleacs.com",
                  img: "https://cdn-icons-png.flaticon.com/512/732/732200.png",
                  alt: "Mail",
                },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`
        w-10 h-10
        rounded-full
        flex items-center justify-center
        bg-white
        shadow-md
        hover:scale-110
        transition-all duration-300
      `}
                >
                  <img
                    src={item.img}
                    alt={item.alt}
                    className="w-5 h-5 object-contain"
                  />
                </a>
              ))}
            </div> */}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`xl:hidden p-2 rounded-lg transition-all ${
                scrolled
                  ? "text-black hover:bg-gray-100"
                  : "text-white hover:bg-white/10"
              }`}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            className="xl:hidden overflow-hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-2">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium ${
                    location.pathname === item.path
                      ? "bg-primary text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

              {/* Mobile Social Icons */}
              {/* <div className="flex gap-3 pt-4">
                {socialLinks.map(({ icon: Icon, href }, index) => (
                  <a
                    key={index}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div> */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
