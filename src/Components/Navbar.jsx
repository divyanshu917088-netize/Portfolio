
import React, { useState } from 'react'


const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', link: '#home' },
    { name: 'About', link: '#about' },
    { name: 'Skills', link: '#skills' },
    { name: 'Projects', link: '#projects' },
    { name: 'Contact', link: '#contact' }
  ]

  return (
    <nav className="w-full bg-[#020817] text-white px-6 md:px-20 py-5 border-b border-gray-800 sticky top-0 z-50  shadow-md p-4">

      <div className="flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold">
          Divyanshu<span className="text-blue-400">.</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-300">
          {navLinks.map((item) => (
            <li key={item.name}>
              <a
                href={item.link}
                className="hover:text-blue-400 transition duration-300"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Resume Button */}
        <a
          href="/resume.pdf"
          download
          className="hidden md:block bg-blue-500 hover:bg-blue-600 duration-75 px-5 py-2 rounded-lg transition"
        >
          Download CV
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl text-blue-400"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col gap-5 mt-6 pb-4 text-gray-300">

          {navLinks.map((item) => (
            <li key={item.name}>
              <a
                href={item.link}
                onClick={() => setMenuOpen(false)}
                className="block hover:text-blue-400 transition"
              >
                {item.name}
              </a>
            </li>
          ))}

          {/* <li>
            <a
              href="/resume.pdf"
              download
              className="inline-block bg-blue-600 px-5 py-2 rounded-lg text-white"
            >
              Download CV
            </a>
          </li> */}

        </ul>
      )}

    </nav>
  )
}

export default Navbar
