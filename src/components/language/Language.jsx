import React from "react"; 
import { RevealOnScroll } from "../RevealOnScroll";

export const Language = () => {
    const languages =[
        {code:'Am', name: 'Ahmaric',level:'Maternal'},
        {code:'Or', name: 'Oromic',level:'Fluent'},
        {code:'En', name: 'English',level:'Intermediate'},
        {code:'Ge', name: 'Geez',level:'Beginner'}
    ];
    return (
        <section data-aos="fade-up" data-aos-delay="400" 
        className=" flex flex-wrap md:flex-nowrap items-center justify-center gap-10 md:gap-20 h-[400px] text-blue-700 mt-11">
             <RevealOnScroll>
                <div className="max-w-3xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                 {""}
                    Languages
                 </h2>
            <div className="grid grid-cols-2  md:flex md:gap-20 gap-10  rounded-xl p-3 border-white/10 border hover:-translate-y-1 transition-all">
                {languages.map((language, index) => (
                    <div key={index} className="achievement flex flex-col items-center">
                        <div className="circle w-20 h-20 md:w-20 bg-gradient-to-b from-[#ff9743] to-[#ffc460] z-1 rounded-full relative flex items-center justify-center text-lg md:text-xl font-bold mb-6 md:mb-8 shadow-lg">
                            <span className="">{language.code}</span>

                        </div>
                     {/* <div className="absolute top-[-6px] left-[-6px]  
                        right-[-6px] bottom-[-6px] md:top-[-6px] md:left-[-6px] 
                        md:right-[-6px] md:bottom-[-6px] border-2 border-blue-800 
                    rounded-full bg-gradient-to-b from-[#ff9743] to-[#ffc460] shadow-[0_0_20px_rgba(255,165,0,0.5)] z-0"></div>  */}
                    <span className="text-xl md:text-xl text-white z-1">{language.name}</span>
                    <span className="text-[#ffa600] text-lg md:text-xl font-bold z-1">{language.level}</span>
                    </div>
                ))}
            </div>
            </div>
            </RevealOnScroll>

        </section>
    )
}