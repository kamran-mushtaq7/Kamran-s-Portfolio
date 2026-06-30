
import {skillsData} from '../assets/asstes'

const Skills = () => {
  return (
    <>
    <div id="skills" className="py-20" >
        <div className="max-w-7xl mx--auto px-6">
            <div className="text-center mb-16">
                <h2 className=" text-4xl sm:text-5xl font-bold mb-6">
                    <span className="text-teal-600">Technical</span>
                    <span>Skills</span>
                </h2>

                {/* para */}

                <p className="text-xl mb-6  mx-aut0">Mastering the tools that power modern web experiences</p>
            </div>

            {/* another div grid */}
            <div className=" grid grid-cols-1 md:grid-cols-5 gap-6">
                {skillsData.map((skill, index) => {
                    const Icon = skill.icon;
                    return (
                        <div key={index} className="p-6 border bg-teal-50/10 border-teal-700 rounded-xl text-center cursor-pointer hover:border-b-4 hover:border-b-teal-800 hover:border-r-4 hover:border-r-teal-800 hover:-translate-y-1 transition-all duration-300">
                            <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center border-gray-300 bg-gray-50 mb-4">
                                <Icon className="w-8 h-8 text-teal-800" />
                            </div>

                            <h3 className='text-xl mb-2 font-bold text-zinc-600'>
                                {skill.title}
                            </h3>
                            <p className='text-sm text-zinc500'>
                                {skill.technologies.join(', ')}
                            </p>
                
                        </div>
                    )
                })}
            </div>
        </div>
    </div>
    </>
  )
}

export default Skills