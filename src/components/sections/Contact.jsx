import { RevealOnScroll } from "../RevealOnScroll";

export const  Contact = () => {

  return <section id="contact" 
  className="min-h-screen flex items-center justify-center py-20">

  <RevealOnScroll>
    <div className="px-4 w-full max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
       {""}
        Get In Touch
      </h2>

      {/* Contact Info & Social Media */}
      <div className="mb-8 text-center">
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-6">
          {/* Phone */}
          <a href="tel:+251912345678" className="flex items-center gap-2 text-gray-300 hover:text-blue-500 transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
            </svg>
            <span>+251 936 116 761</span>
          </a>

          {/* Email */}
          <a href="https://workunetsanet143@gmail.com" className="flex items-center gap-2 text-gray-300 hover:text-blue-500 transition-colors">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
            </svg>
            <span>workunetsanet143@gmail.com</span>
          </a>
        </div>

        {/* Social Media Links */}
        <div className="flex justify-center gap-6 mb-8">
          {/* GitHub */}
          <a href="https://github.com/NetsanetWorku" target="_blank" rel="noopener noreferrer" 
             className="text-gray-300 hover:text-blue-500 transition-colors">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>

          {/* LinkedIn */}
          <a href="https://linkedin.com/in/netsanet" target="_blank" rel="noopener noreferrer"
   className="text-gray-300 hover:text-blue-500 transition-colors">
  <img src="/linked.png" alt="linked" className="w-10 h-10 rounded-full" />
</a>
              {/* youtube */}
          <a href="https://www.youtube.com/@NetsanetWorku-s2f1d" target="_blank" rel="noopener noreferrer"
   className="text-gray-300 hover:text-blue-500 transition-colors">
  <img src="/youtube.png" alt="youtube" className="w-10 h-10 rounded-full" />
</a>

          {/* Telegram */}
          <a href="https://t.me/Abi_yam21" target="_blank" rel="noopener noreferrer"
   className="text-gray-300 hover:text-blue-500 transition-colors">
  <img src="/telegram.png" alt="telegram" className="w-10 h-10 rounded-full" />
</a>

        </div>
      </div>

      {/* Contact Form */}
      <form action="" className="space-y-6">
        <div className="relative flex justify-center">
          <input type="text" id="name" name="name"required placeholder="Name......"
          className="w-full max-w-2xl bg-white/5 border border-white/10
           rounded px-4 py-3 text-white transition focus:outline-none 
           focus:border-blue-500 hover:border-green-500 focus:bg-blue-500/5" />
        </div>
        <div className="relative flex justify-center">
          <input type="text" id="email" name="email"required placeholder="example@gmail.com"
          className="w-full max-w-2xl bg-white/5 border border-white/10
           rounded px-4 py-3 text-white transition focus:outline-none 
           focus:border-blue-500 hover:border-green-500 focus:bg-blue-500/5" />
        </div>
        <div className="relative flex justify-center">
          <textarea type="text" id="message" name="message"required rows="5" placeholder="Your Message......"
          className="w-full max-w-2xl bg-white/5 border border-white/10
           rounded px-4 py-3 text-white transition focus:outline-none 
           focus:border-blue-500 hover:border-green-500 focus:bg-blue-500/5 " />
        </div>
        <div className="flex justify-center">
          <button type="submit"
        className="w-40 bg-blue-500 text-white py-3 px-6 
        rounded font-bold transition relative overflow-hidden 
        hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(59, 130, 246,0.4)]" >
          Send Message
        </button>
        </div>
      </form>

    </div>

  </RevealOnScroll>
    
    </section>
};
