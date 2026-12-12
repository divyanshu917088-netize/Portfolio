
import React from "react";
import { GraduationCap, MapPin, Code2, Laptop, Target } from "lucide-react";
import profile from '../assets/programmer-night.jpg'

const About = () => {
  return (
    <section
      id="about"
      className="bg-[#020817] text-white py-20 px-5 md:px-10"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">
          <p className="text-blue-400 uppercase tracking-[4px] text-sm mb-3">
            Get To Know Me
          </p>
          <h2 className="text-3xl md:text-5xl font-bold">
            About <span className="text-blue-500">Me</span>
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-blue-600 rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition duration-500"></div>

            <div className="relative border border-blue-500/30 rounded-2xl overflow-hidden bg-[#0b1930]">
              <img
                src={profile}
                alt="Developer workspace"
                className="w-full h-[300px] md:h-[420px] object-cover"
              />
            </div>
          </div>

          {/* About Text */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-5">
              I'm a Passionate
              <span className="text-blue-500"> Developer</span>
            </h3>

            <p className="text-gray-400 leading-8 mb-5">
              Hello! I'm a B.Tech Computer Science student passionate
              about web development, programming and technology.
              I enjoy building modern, responsive and user-friendly
              web applications.
            </p>

            <p className="text-gray-400 leading-8 mb-8">
              I have knowledge of HTML, CSS, JavaScript, React and
              Python. I am continuously learning new technologies
              and improving my problem-solving skills to become
              a successful software developer.
            </p>

            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <InfoCard
                icon={<GraduationCap />}
                title="Education"
                value="B.Tech CSE - 7th Sem"
              />

              <InfoCard
                icon={<MapPin />}
                title="Location"
                value="Derabssi SAS Nager Mohali, India"
              />

              <InfoCard
                icon={<Code2 />}
                title="Interest"
                value="Web Development"
              />

              <InfoCard
                icon={<Laptop />}
                title="Goal"
                value="Software Developer"
              />

            </div>

            {/* Button */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 mt-8 px-7 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition duration-300 hover:shadow-lg hover:shadow-blue-500/30"
            >
              Let's Connect <Target size={18} />
            </a>

          </div>
        </div>
      </div>
    </section>
  );
};

// Reusable Info Card
const InfoCard = ({ icon, title, value }) => {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-[#0b1930] border border-blue-500/20 hover:border-blue-500 hover:-translate-y-1 transition duration-300">

      <div className="text-blue-400">
        {icon}
      </div>

      <div>
        <h4 className="text-sm text-gray-400">{title}</h4>
        <p className="text-sm font-semibold text-white">{value}</p>
      </div>

    </div>
  );
};

export default About;
