
import React from 'react'

const Skills = () => {

  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'Bootstrap']
    },
    {
      title: 'Backend Development',
      skills: ['Node.js', 'Express.js', 'REST API']
    },
    {
      title: 'Programming Languages',
      skills: ['Python', 'C', 'C++', 'JavaScript']
    },
    {
      title: 'Database & Tools',
      skills: ['MongoDB', 'MySQL', 'Git', 'GitHub', 'VS Code']
    }
  ]

  return (
    <section
      id="skills"
      className="min-h-screen bg-[#020817] text-white px-6 sm:px-10 md:px-16 lg:px-20 py-20"
    >

      {/* Heading */}
      <div className="text-center mb-14">

        <p className="text-blue-500 font-semibold text-lg mb-2">
          What I Know
        </p>

        <h2 className="text-4xl sm:text-5xl font-bold">
          My <span className="text-blue-500">Skills</span>
        </h2>

        <p className="text-gray-400 mt-4 max-w-xl mx-auto">
          Technologies and tools I use to build modern
          web applications and solve problems.
        </p>

      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {skillCategories.map((category, index) => (

          <div
            key={index}
            className="bg-[#020817] border border-gray-800 rounded-xl p-6 hover:border-blue-500 hover:-translate-y-2 transition duration-300"
          >

            <h3 className="text-xl font-bold text-blue-500 mb-6">
              {category.title}
            </h3>

            <div className="flex flex-wrap gap-3">

              {category.skills.map((skill, i) => (

                <span
                  key={i}
                  className="bg-[#020817] border border-blue-700 px-3 py-2 rounded-lg text-gray-300 text-sm hover:bg-blue-800 hover:text-white hover:border-blue-500 transition duration-300"
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>

        ))}

      </div>

    </section>
  )
}

export default Skills
