import { FaArrowRight } from "react-icons/fa6"
import { assets } from "../assets/asstes"


const Hero = () => {
  return (
    <>
    <div id="home" className='min-h-screen flex items-center pt-16' >
        <div className="max-w-7xl mx-auto px-6 py-20" >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center" > 
                <div className="text-center lg:text-left">
                    <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-10">
                        <span className="text-zinc-700">FrontEnd Developer</span>
                        <br />
                        <span className="text-cyan-700 ">ReactJs</span>
                    </h1>

                    {/* Paragraph */}
                    <p className="text-xl text-zinc-900 mb-6 dark:text-white"> 
                        I can build immersive responsive Websites with amazing UI design.
                    </p>
                    {/* button */}
                          <div className="flex flex-col md:flex-row items-center gap-4">
                              <button
                                  onClick={() => document.getElementById('work').scrollIntoView({ behavior: 'smooth' })}
                                  className="flex gap-2 items-center px-10 py-4 bg-black rounded-full text-slate-200 hover:text-white cursor-pointer dark:bg-teal-700 dark:hover:bg-teal-800 transition duration-300 ">
                                  View My Work <FaArrowRight />
                              </button>

                              <button
                                  onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                                  className="flex gap-2 items-center border border-slate-400 rounded-full px-10 py-4 hover:border-slate-800 transition duration-300 cursor-pointer dark:border-teal-700 dark:hover:border-teal-800"
                              >
                                  Contact Me <FaArrowRight />
                              </button>
                          </div>

                </div>

                {/* image section = right side */}

                <div className="flex justify-center" >
                    <div className="relative w-72 h-72 sm:w-80 sm:h-80 floating" >
                        <div className="absolute inset-0 rounded-2xl overflow-hidden border-4 border-slate-700/30 glow dark:border-white" >
                        <img className="w-full h-full object-cover" src={assets.profileImg} alt="Profile" />                        
                        </div>

                       
                    </div>                    
                 </div>                         





            </div>
        </div>

    </div>
    </>
  )
}

export default Hero