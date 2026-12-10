
import React from 'react'
import ecommerceImg from '../assets/e-commerce.avif';
import analyzerImg from '../assets/analyzer.jpg'
import managmentImg from '../assets/managment.avif'

const Projects = () => {

  const projects = [
    {
      title: 'E-Commerce Website',
      description: 'A responsive online shopping website with product listing, shopping cart and modern UI.',
      tech: ['React', 'JavaScript', 'Tailwind CSS'],
      image: ecommerceImg,
      github: 'https://github.com/',
      live: '#'
    },
    {
      title: 'Resume Analyzer',
      description: 'A resume analysis project that helps users identify mistakes and improve their resumes.',
      tech: ['React', 'JavaScript', 'CSS'],
      image: analyzerImg,
      github: 'https://github.com/',
      live: '#'
    },
    {
      title: 'Student Management System',
      description: 'A student management application to manage student records and information.',
      tech: ['Python', 'MySQL'],
      image: managmentImg,
      github: 'https://github.com/',
      live: '#'
    }
  ]

  return (
    <section
      id="projects"
      className="min-h-screen bg-[#020817] text-white px-6 sm:px-10 md:px-16 lg:px-20 py-20"
    >

      {/* Heading */}
      <div className="text-center mb-14">

        <p className="text-blue-500 font-semibold text-lg mb-2">
          My Work
        </p>

        <h2 className="text-4xl sm:text-5xl font-bold">
          My <span className="text-blue-500">Projects</span>
        </h2>

        <p className="text-gray-400 mt-4 max-w-xl mx-auto">
          Here are some projects I have built using
          different technologies.
        </p>

      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {projects.map((project, index) => (

          <div
            key={index}
            className="bg-[#020817] rounded-xl bg-cover bg-center bg-no-repeat overflow-hidden border border-gray-800 hover:border-blue-500 hover:-translate-y-2 transition duration-300"
          >

            {/* Project Image */}
            <div className="h-52 overflow-hidden bg-[#0f1b41]">

              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover hover:scale-110 transition duration-500"
              />

            </div>

            {/* Project Details */}
            <div className="p-6">

              <h3 className="text-2xl font-bold mb-3">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-5">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-6">

                {project.tech.map((item, i) => (
                  <span
                    key={i}
                    className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-xs border border-blue-500/30"
                  >
                    {item}
                  </span>
                ))}

              </div>

              {/* Buttons */}
              <div className="flex gap-4">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 text-center border border-blue-500 text-blue-500 py-2 rounded-lg hover:bg-blue-800 hover:text-white transition"
                >
                  GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 text-center bg-blue-500 py-2 rounded-lg hover:bg-blue-800 transition"
                >
                  Live Demo
                </a>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  )
}

export default Projects
