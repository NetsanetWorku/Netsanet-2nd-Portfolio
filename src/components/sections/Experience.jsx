import { RevealOnScroll } from '../RevealOnScroll';

export const Experience = () => {
  const experiences = [
    {
      title: "Junior Web Developer",
      company: "Freelance Projects",
      period: "2025/2026 - Present",
      description: "Building responsive websites and learning modern web development technologies. Working on personal projects to improve skills in front-end and back-end development.",
      technologies: ["HTML", "CSS", "JavaScript", "PHP", "Laravel", "React", "MySQL"]
    },
    {
      title: "Web Development Student",
      company: "Self-Learning & Practice",
      period: "2024/2025 - 2025/2026",
      description: "Learning web development fundamentals through online courses and tutorials. Building small projects to practice HTML, CSS, JavaScript, and exploring frameworks.",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "Git"]
    }
  ];

  return (
    <section id="experience" className="min-h-screen flex items-center justify-center py-20">
      <RevealOnScroll>
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            Experience & Learning Journey
          </h2>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className="p-6 rounded-xl border border-white/10 hover:border-blue-500/30 hover:-translate-y-1 transition-all"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-green-500 mb-1">{exp.title}</h3>
                    <p className="text-lg text-gray-300">{exp.company}</p>
                  </div>
                  <span className="text-blue-400 text-sm md:text-base mt-2 md:mt-0">{exp.period}</span>
                </div>
                
                <p className="text-gray-400 mb-4">{exp.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, i) => (
                    <span 
                      key={i}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
