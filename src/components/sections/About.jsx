import { RevealOnScroll } from '../RevealOnScroll';
export const About = () => {
  const frontendSkills = [
    "React",
    "Tailwindcss",
    "Html",
    "CSS",
    "Next-Js"
  ];
  const backendSkills = [
    "Python",
    "Laravel",
    "PHP",
    "MySQL",
    "Node-Js"
  ];
  return (
    <section id="about" 
    className="min-h-screen flex items-center z-10 justify-center py-20">
      <RevealOnScroll>

      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
          {""}
          About Me
        </h2>
        <div className="rounded-xl p-8 border-white/10 font-bold border hover:-translate-y-1 transition-all">
          <p className="text-gray-300 mb-6">
            Passionate developer with expertise in building scalable 
            web application and creating innovative solutions.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4 text-green-600">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                {frontendSkills.map((tech, key) =>(
                  <span 
                  key={key}
                  className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/50
                  hove:shadow-[0_20px_8px_rgba(59, 130, 246, 0.2)] transition"
                  >
                    {tech}
                  </span>

                ))}
              </div>
            </div>
            <div className="rounded-xl p-6 hover:translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4 text-green-600">Backend</h3>
              <div className="flex flex-wrap gap-2">
                {backendSkills.map((tech, key) =>(
                  <span 
                  key={key}
                  className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/50
                  hove:shadow-[0_20px_8px_rgba(59, 130, 246, 0.2)] transition"
                  >
                    {tech}
                  </span>

                ))}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="p-6 rounded-xl border-white/10 hover:-translate-y-1 transition-all">
            <h3 className="text-xl font-bold mb-4 text-green-600">Education</h3>
            <ul className="list-disk list-inside text-gray-350 space-y-2 ">
              <li>
                <strong>B.S In computer Science</strong>-Madda Walabu University(2023-2028)
              </li>
              <li>
                Relevant Coursework: Data Structure, 
                Web programming, Computer Networking, 
                Cloud Computing, Database.....
              </li>
            </ul>
            </div>
            <div className="p-6 rounded-xl border-white/10 hover:-translate-y-1 transition-all">
            <h3 className="text-xl font-bold mb-4 text-green-600">Work Experience</h3>
            <div className="space-y-4 text-gray-300">
              <div>
                <h4 className="font-semibold">Computer Science Student at Madda Walabu University(2025/2026)</h4>
                <p>Developed and maintained microservices 
                  for web-based applications.
                </p>
              </div>
              <div>
               <h4 className="font-semibold">Intern at Asela Startups (2024/2025)</h4>
               <p>Assisted in building front-end components and integration REST APIs
               </p>
              </div>
            </div>
            </div>

          </div>
        </div>
      </div>
      </RevealOnScroll>
    </section>
  );
};
