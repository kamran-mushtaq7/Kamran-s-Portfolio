
import { FaCode } from "react-icons/fa6"
import { assets, profileData } from "../assets/asstes"

const About = () => {

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/kamranRESUME.pdf';
    link.download = 'kamranRESUME.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
    <div id="about" className="py-20 ">
        <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                      <div className="order-1">
                          <h2 className="text-4xl md:text-5xl font-bold mb-4">
                              <span className="text-teal-800">About</span>
                              <span>Me</span>
                          </h2>

                          {/* para */}
                          <p className="text-md- mb-2 leading-8">
                              I'm a passionate Frontend Developer specializing in React.js, dedicated to building modern, responsive, and user-friendly web applications. I enjoy transforming ideas and designs into interactive digital experiences that are both visually appealing and highly functional.
                          </p>
                          <p className="text-md- mb-2 leading-8">
                              My goal is to create efficient, accessible, and high-quality web applications that provide real value to users while delivering exceptional user experiences.
                          </p>

                          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-6">
                              {
                                  profileData.map((data, index) => (
                                      <div key={index} className="w-full h-55 sm:w-50 p-6 border border-zinc-400 rounded hover:border-teal-700 cursor-pointer hover:border-b-4 hover:border-r-4 hover:border-b-teal-700 hover:border-r-teal-700 transition duration-300 hover:-translate-y-1">
                                          <FaCode className="text-3xl mb-4" />
                                          <h1 className="text-xl font-bold mb-4">{data.title}</h1>
                                          <p>{data.technologies.join(', ')}</p>
                                      </div>
                                  ))
                              }
                          </div>

                            {/* button */}

                          <div>
                              <button
                                  onClick={handleDownload}
                                  className="inline-block px-8 py-4 bg-zinc-700 text-white rounded-full cursor-pointer transition duration-300 hover:bg-teal-700"
                              >
                                  Download Resume
                              </button>
</div>
                      
                      </div>

                      <div className="order-1 lg:oder-2 flex justify-center">
                        <div className="relative w-full max-w-md">
                            <div className="rounded-2xl overflow-hidden border-4 border-zinc-700/30 glow dark:border-white">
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

export default About