import { RevealOnScroll } from '../RevealOnScroll';
export const Home = () => {
  return (
    <section 
    id="home" 
    className="min-h-screen flex items-center justify-center relative pt-24"
    >
      <RevealOnScroll>
      <div className="text-center z-10 px-4">
        {/* Profile Photo */}
        <div className="mb-8 flex justify-center">
          <img 
            src="/netsanet.jpg" 
            alt="Netsanet Worku" 
            className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-blue-500 shadow-lg object-cover"
          />
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight font-mono bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
          Hello, I'm <span className="text-blue-500">Netsanet Worku</span>
        </h1>
        <h2 className="text-xl md:text-2xl font-semibold text-green-500 mb-4">Full Stack Developer</h2>
        <p className="text-base md:text-lg text-white-400 mb-8 max-w-lg mx-auto" >
          I'm a begginner web developer who loves to build modern web applications. 
          My goal is to buld solutions that offer both exceptional performance 
          and a delightful user exprience.
          </p>
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
          <a href="#projects" 
          className="bg-blue-500 text-white py-3 px-6 rounded font-medium  transition relative overflow-hidden hover:translate-y-0.5 
          hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.4)">
            View Projects
          </a>
          <a href="#contact" 
          className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium translation-all duration-200 hover:translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.2)] hover:bg-blue-500/10">
            Contact Me
          </a>
        </div>
      </div>
      </RevealOnScroll>
    </section>
  );
};
