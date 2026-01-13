import countriesImg from "@assets/3shots_so.png";
import spaceImg from "@assets/429shots_so.png";
import degensImg from "@assets/651shots_so.png";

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
      ready: true,
   },
];

function App() {
   return (
      <section className="mt-10 px-14">
         {projects.map((project) => (
            <a
               href={project.link}
               target="_blank"
               className="group relative block rounded-none border-b shadow-none outline-none px-12 py-10 cursor-pointer border-[#c9c9c9] transition-all duration-200 hover:opacity-50"
            >
               <div className="flex items-center justify-between">
                  <h2 className="font-gothic text-6xl">{project.name}</h2>
                  <p>{project.status}</p>
               </div>

               {/* <div className="absolute">
            <img src={project.img} alt={project.name} />
            <div>
               View
            </div>
         </div> */}
            </a>
         ))}
      </section>
   );
}

export default App;
