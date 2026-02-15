import { RevealOnScroll } from '../RevealOnScroll';
export const Projects = () => {
  const projects = []
    

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center py-20" 
    >
      <RevealOnScroll>
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 
        bg-gradient-to-r from-blue-500 to-cyan-400 
        bg-clip-text text-transparent text-center">
          {"Featured Projects"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl border border-white/10 
            hover:-translate-y-1 hover:border-blue-500/30 
            hover:shadow-[0_20px_8px_rgba(59, 130, 246, 0.2)] transition">
              <h3 className="text-xl font-bold mb-2 text-green-500">Education Platform</h3>
            <p className="text-gray-400 mb4">
              Modern Infrastructure management with real-time monitoring 
              and automated school.
            </p>
            
            <div>
              {["React", "Python", "Next-Js", "Laravel"].map((tech, key) =>(
                <span
                  key={key}
                  className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/50
                  hove:shadow-[0_20px_8px_rgba(59, 130, 246, 0.1)] transition-all"
                  >
                    {tech}
                </span>
              ))}
              </div>
              <div className="flex justify-between items-center">
                <a href="#" 
                className="text-blue-400 hover:text-blue-300 transition-colors my-4">
                  {"View Project"} {""}</a>
              </div>
            </div>
            <div className="p-6 rounded-xl border border-white/10 
            hover:-translate-y-1 hover:border-blue-500/30 
            hover:shadow-[0_20px_8px_rgba(59, 130, 246, 0.2)] transition">
              <h3 className="text-xl font-bold mb-2 text-green-500">AI Analtics Dashboard</h3>
            <p className="text-gray-400 mb4">
              UL Powered data visualization platform with predictive analytics and interactive reports
            </p>
            
            <div>
              {["JavaScript", "Python", "Flask", "Laravel"].map((tech, key) =>(
                <span
                  key={key}
                  className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/50
                  hove:shadow-[0_20px_8px_rgba(59, 130, 246, 0.1)] transition-all"
                  >
                    {tech}
                </span>
              ))}
              </div>
              <div className="flex justify-between items-center">
                <a href="#" 
                className="text-blue-400 hover:text-blue-300 transition-colors my-4">
                  {"View Project"} {""}</a>
              </div>
            </div>
            <div className="p-6 rounded-xl border border-white/10 
            hover:-translate-y-1 hover:border-blue-500/30 
            hover:shadow-[0_20px_8px_rgba(59, 130, 246, 0.2)] transition">
              <h3 className="text-xl font-bold mb-2 text-green-500">Real-Time Chat APP</h3>
            <p className="text-gray-400 mb4">
              Scalable chat platform supporting real-time messaging presence and group chat features.
            </p>
            
            <div>
              {["React", "Express", "Flask", "Laravel"].map((tech, key) =>(
                <span
                  key={key}
                  className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/50
                  hove:shadow-[0_20px_8px_rgba(59, 130, 246, 0.1)] transition-all"
                  >
                    {tech}
                </span>
              ))}
              </div>
              <div className="flex justify-between items-center">
                <a href="#" 
                className="text-blue-400 hover:text-blue-300 transition-colors my-4">
                  {"View Project"} {""}</a>
              </div>
            </div>
          </div>
          
      </div>
      </RevealOnScroll>
    </section>
  );
};
