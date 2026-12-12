
import React from "react";
import {
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaFacebookF,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  const socialLinks = [
    {
      name: "Instagram",
      icon: <FaInstagram />,
      link: "https://www.instagram.com/divyanshu_verma11/?hl=en",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedinIn />,
      link: "https://www.linkedin.com/in/divyanshu-verma-646819358?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    },
    {
      name: "GitHub",
      icon: <FaGithub />,
      link: "https://github.com/divyanshu917088-netize",
    },
    {
      name: "Facebook",
      icon: <FaFacebookF />,
      link: "https://www.facebook.com/profile.php?id=100092312905095",
    },
  ];

  const quickLinks = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Education", link: "#education" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <footer className="bg-[#020817] text-gray-400 border-t border-gray-800">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo and About */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              Divyanshu<span className="text-blue-500">.</span>
            </h2>

            <p className="mt-4 text-sm leading-7">
              A passionate Computer Science student interested in
              web development and software engineering.
              Always learning and building something new.
            </p>

            <a
              href="mailto:your_email@gmail.com"
              className="flex items-center gap-2 mt-4 text-sm hover:text-blue-500 transition"
            >
              <FaEnvelope className="text-blue-500" />
              your_email@gmail.com
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.link}
                    className="hover:text-blue-500 hover:translate-x-1 inline-block transition duration-300"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Follow Me
            </h3>

            <p className="text-sm mb-5">
              Connect with me on social media.
            </p>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="w-10 h-10 flex items-center justify-center rounded-full
                  bg-gray-800 text-white text-lg
                  hover:bg-blue-500 hover:-translate-y-1
                  transition duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Back to Top */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Let's Connect
            </h3>

            <div>
              <p>📞 : +919170880284</p>
              <p> ✉: divyanshu917088@gmail.com</p> <br /> 

            </div>


            <p className="text-sm leading-7 mb-5">
              Have a project or opportunity? Feel free to contact me.
            </p>

            
            <a
              href="#contact"
              className="inline-block px-5 py-2 rounded-lg bg-blue-500
              text-white font-medium hover:bg-blue-600 transition"
            >
              Contact Me
            </a>

            <div className="mt-5">
              <a
                href="#home"
                className="inline-flex items-center gap-2 text-sm
                hover:text-blue-500 transition"
              >
                Back to Top <FaArrowUp />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-6
        flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-sm text-center">
            © {new Date().getFullYear()} Divyanshu Verma. All Rights Reserved.
          </p>

          <p className="text-sm">
            Made with <span className="text-blue-500">♥</span> using React
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
