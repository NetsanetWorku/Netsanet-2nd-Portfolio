export const MobileMenu = ({ menuOpen, setMenuOpen }) => {
  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  if (!menuOpen) return null;

  return (
    <div className="fixed top-0 left-0 w-full h-auto z-50 bg-gray-800/95 backdrop-blur-sm md:hidden">
      <div className="flex flex-col items-center justify-center py-8 gap-6">
        <button 
          onClick={() => setMenuOpen(false)} 
          className="absolute top-4 right-6 text-4xl text-gray-300 hover:text-white transition-colors"
          aria-label="Close menu"
        >
          ×
        </button>
        <a 
          href="#home" 
          onClick={handleLinkClick} 
          className="text-2xl text-gray-300 hover:text-blue-500 transition-colors"
        >
          Home
        </a>
        <a 
          href="#about" 
          onClick={handleLinkClick} 
          className="text-2xl text-gray-300 hover:text-blue-500 transition-colors"
        >
          About
        </a>
        <a 
          href="#experience" 
          onClick={handleLinkClick} 
          className="text-2xl text-gray-300 hover:text-blue-500 transition-colors"
        >
          Experience
        </a>
        <a 
          href="#projects" 
          onClick={handleLinkClick} 
          className="text-2xl text-gray-300 hover:text-blue-500 transition-colors"
        >
          Projects
        </a>
        <a 
          href="#gallery" 
          onClick={handleLinkClick} 
          className="text-2xl text-gray-300 hover:text-blue-500 transition-colors"
        >
          Gallery
        </a>
        <a 
          href="#contact" 
          onClick={handleLinkClick} 
          className="text-2xl text-gray-300 hover:text-blue-500 transition-colors"
        >
          Contact
        </a>
      </div>
    </div>
  );
};
