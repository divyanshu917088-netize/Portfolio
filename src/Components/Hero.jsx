
import React from 'react'
import profile from '../assets/Divyanshu.jpeg'

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#020817] text-white flex flex-col-reverse md:flex-row items-center justify-center px-6 sm:px-10 md:px-16 lg:px-20 py-16 gap-12"
    >

      {/* Left Content */}
      <div className="w-full md:w-1/2 text-center md:text-left space-y-5">

        <p className="text-blue-400 text-lg font-semibold">
          Hello, I'm
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold">
          Divyanshu
          <span className="text-blue-400"> Verma</span>
        </h1>

        <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-300">
          Full Stack Developer
        </h2>

        <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
          I'm a Computer Science Engineering student passionate
          about building modern web applications and learning
          new technologies. I love coding and solving problems.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">

          <a
            href="#projects"
            className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg font-semibold transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="border border-blue-800 text-blue-400 hover:bg-blue-500 hover:text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Contact Me
          </a>

        </div>

        {/* Social Links */}
        <div className="flex justify-center md:justify-start gap-6 pt-5 text-gray-400">

          <a href="https://github.com/" target="_blank" rel="noreferrer"
            className="hover:text-blue-400 transition">
            GitHub
          </a>

          <a href="https://linkedin.com/" target="_blank" rel="noreferrer"
            className="hover:text-blue-400 transition">
            LinkedIn
          </a>

        </div>

      </div>

      {/* Right Profile Image */}
      <div className="w-full md:w-1/2 flex justify-center">

        <div className="w-52 h-52 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-full border-4 border-blue-600-500 overflow-hidden shadow-[0_0_50px_rgba(59,130,246,0.3)]">

          <img
            src={profile}
            alt="My profile"
            className="w-full h-full object-cover"
          />

        </div>

      </div>

    </section>
  )
}

export default Hero
