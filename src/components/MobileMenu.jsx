export const MobileMenu = ({ menuOpen, setMenuOpen }) => {
  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  if (!menuOpen) return null;

  return (
    <div className="fixed top-5 right-0 right-50% w-50% h-auto z-50 bg-gray-700/95 backdrop-blur-sm md:hidden">
      <div className="flex flex-col items-left justify-left px-6 gap-2">
        <button 
          onClick={() => setMenuOpen(false)} 
          className="absolute top-0 right-6 text-3xl text-gray-300 hover:text-white transition-colors"
          aria-label="Close menu"
        >
          ×
        </button>
        <a 
          href="#home" 
          onClick={handleLinkClick} 
          className="text-xl text-gray-300 hover:text-blue-600 transition-colors"
        >
          Home
        </a>
        <a 
          href="#about" 
          onClick={handleLinkClick} 
          className="text-xl text-gray-300 hover:text-green-600 transition-colors"
        >
          About
        </a>
        <a 
          href="#experience" 
          onClick={handleLinkClick} 
          className="text-xl text-gray-300 hover:text-blue-600 transition-colors"
        >
          Experience
        </a>
        <a 
          href="#projects" 
          onClick={handleLinkClick} 
          className="text-xl text-gray-300 hover:text-green-600 transition-colors"
        >
          Projects
        </a>
        <a 
          href="#gallery" 
          onClick={handleLinkClick} 
          className="text-xl text-gray-300 hover:text-blue-600 transition-colors"
        >
          Gallery
        </a>
        <a 
          href="#contact" 
          onClick={handleLinkClick} 
          className="text-xl text-gray-300 hover:text-green-600 transition-colors"
        >
          Contact
        </a>
      </div>
    </div>
  );
};
