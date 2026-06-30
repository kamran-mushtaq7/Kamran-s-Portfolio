
import {projectData} from '../assets/asstes'

const Work = () => {
  return (
    <>
    <div id="work" className="py-20">
        <div className="max-w-7xl mx-auto px-6 py-6" >
            <div className="mb-16 text-center">
                <h2 className="text-4xl sm:text-5xl font-bold text-slate-700">Feature 
                    <span className="text-teal-600">Projects</span>
                </h2>

                <p className="text-xl max-w-3xl mx-auto">Cutting-edge web applications built with modern technologies</p>
            </div>

            {/* Grid */}

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                {projectData.map((project, index) =>(
                    <div key={index}
                        className="group flex flex-col rounded overflow-hidden border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition duration-300 cursor-pointer">
                        <div className="relative flex items-center justify-center h-[40%] overflow-hidden">
                            <img className="group-hover:opacity-100 w-full h-full object-cover" src={project.image} alt="" />
                        </div>

                        {/* contect */}
                        <div className='p-6 h-[60%] p-4'>
                            <h3 className='text-xl font-bold mb-2 dark:text-teal-700'>
                                {project.title}
                            </h3>
                            <p className='text-slate-700 text-sm dark:text-white'>
                                {project.description}
                            </p>

                            <div className='flex flex-wrap gap-2 mt-6'>
                                {project.tech.map((language, index)=>
                                <span key={index} className=' px-4 py-1 bg-gray-300 text-xs font-semibold rounded-full dark:bg-teal-700 dark:text-white'>
                                    {language}
                                </span>
                                )}
                            </div>

                        </div>

                    </div>

                    
                    

                ))}
            </div>
        </div>        
    </div>
    
    </>
  )
}

export default Work