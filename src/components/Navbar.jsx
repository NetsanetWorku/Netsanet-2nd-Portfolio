export const Navbar = ({ menuOpen, setMenuOpen }) => {
    return( 
    <nav className="fixed top-0 w-full z-40 
    bg-[rgba(10,10,10,0.8)]  backdrop-blur-lg 
    border-b border-white/10 shadow-lg">
        <div className="max-w-5xl mx-auto px-4">
            <div className="flex justify-between items-center h-16">
                <div className="flex items-center space-x-3">
                    <img 
                        src="/netsanet.jpg" 
                        alt="Netsanet Worku" 
                        className="w-15 h-15 rounded-full border-2 border-blue-500 shadow-lg object-cover"
                    />
                    <a href="#home" className="font-mono text-xl font-bold text-green-500">
                        Netsanet  <span className="text-blue-500">Portfolio</span>
                    </a>
                </div>
                
                <div className="w-7 h-5 relative cursor-pointer z-40 md:hidden" 
                onClick={() => setMenuOpen((prev) => !prev)}
                >
                    &#9776;
                </div>
                
                <div className="hidden md:flex items-center space-x-8">
                    <a href="#home"
                    className="text-gray-300 hover:text-white transition-colors">
                        Home
                    </a>
                    <a href="#about"
                    className="text-gray-300 hover:text-white transition-colors">
                        About
                    </a>
                    <a href="#experience"
                    className="text-gray-300 hover:text-white transition-colors">
                        Experience
                    </a>
                    <a href="#projects"
                    className="text-gray-300 hover:text-white transition-colors">
                        Projects
                    </a>
                    <a href="#gallery"
                    className="text-gray-300 hover:text-white transition-colors">
                        Gallery
                    </a>
                    <a href="#contact"
                    className="text-gray-300 hover:text-white transition-colors">
                        Contact
                    </a>
                </div>
            </div>
        
        </div>
        <div className="text-blue-500 text-center py-2 animate-pulse font-bold">
            {"Personal Portfolio"}
        </div>
    
    </nav>
    );
}