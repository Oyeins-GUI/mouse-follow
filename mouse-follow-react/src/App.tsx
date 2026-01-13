import countriesImg from "@assets/3shots_so.png";
import spaceImg from "@assets/429shots_so.png";
import degensImg from "@assets/651shots_so.png";
import { useState } from "react";
import { motion } from "motion/react";

const projects = [
   {
      name: "SPACE",
      status: "LIVE",
      img: spaceImg,
      link: "https://space-tourism-with-oyeins.vercel.app/",
      ready: true,
   },
   {
      name: "COUNTRIES",
      status: "LIVE",
      img: countriesImg,
      link: "https://countries-oyeins.vercel.app/",
      ready: true,
   },
   {
      name: "DEGENS",
      status: "LIVE",
      img: degensImg,
      link: "https://www.degensarena.fun/",
      ready: true,
   },
   {
      name: "TOWN MATE",
      status: "WIP",
      img: "",
      link: "",
      ready: false,
   },
];

function App() {
   const [position, setPosition] = useState({ x: 0, y: 0 });

   const handleMouseMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();

      setPosition({
         x: event.clientX - rect.left,
         y: event.clientY - rect.top,
      });
   };

   return (
      <section className="px-14 pt-16 min-h-dvh bg-black dark:bg-white text-white dark:text-black overflow-hidden">
         {projects.map((project) => (
            <a
               href={project.link}
               target="_blank"
               className="group relative cursor-pointer transition-all duration-200"
               onMouseMove={handleMouseMove}
               key={project.name}
            >
               {project.ready && (
                  <motion.div
                     className={`absolute top-0 left-0 items-center justify-center h-75 w-100 hidden group-hover:flex bg-black z-20 border-t border-b border-[#c9c9c9] pointer-events-none`}
                     style={{
                        translateX: "-50%",
                        translateY: "-50%",
                     }}
                     initial={{ opacity: 0 }}
                     animate={{
                        x: position.x,
                        y: position.y,
                        opacity: 1,
                     }}
                     transition={{
                        type: "spring",
                        stiffness: 80,
                        damping: 20,
                        duration: 0.6,
                        ease: [0.76, 0, 0.24, 1],
                     }}
                  >
                     <div className="relative">
                        <p className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white text-center p-5 text-[12px] aspect-square rounded-full bg-blue-700 flex items-center justify-center">
                           View
                        </p>
                        <img src={project.img} alt={project.name} />
                     </div>
                  </motion.div>
               )}
               <div className="flex items-center justify-between border-b border-[#c9c9c9] px-12 py-10 group-hover:opacity-50 transition-all duration-300">
                  <h2 className="font-gothic text-5xl md:text-6xl font-title uppercase m-0 font-semibold transition-all duration-300 group-hover:-translate-x-2.5">
                     {project.name}
                  </h2>
                  <p className="transition-all duration-300 font-light group-hover:translate-x-2.5 uppercase">
                     {project.status}
                  </p>
               </div>
            </a>
         ))}
      </section>
   );
}

export default App;
