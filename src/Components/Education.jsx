
import React from 'react'

const Education = () => {

  const education = [
    {
      degree: 'Bachelor of Technology (B.Tech)',
      field: 'Computer Science Engineering',
      college: 'Universal Group of Institutions',
      year: '2023 - 2027',
      score: 'Currently Pursuing'
    },
    {
      degree: 'Higher Secondary (12th)',
      field: 'Science',
      college: 'SASN Public School Unchahar Raebareli Uttar Pradesh',
      year: '2022 - 2023',
      score: '66%'
    },
    {
      degree: 'Secondary (10th)',
      field: 'School Education',
      college: 'SASN Public School Unchahar Raebareli Uttar Pradesh',
      year: '2020 - 2021',
      score: '80%'
    }
  ]

  return (
    <section
      id="education"
      className="min-h-screen bg-[#020817] text-white px-6 sm:px-10 md:px-16 lg:px-20 py-20"
    >

      {/* Heading */}
      <div className="text-center mb-16">

        <p className="text-blue-500 font-semibold text-lg mb-2">
          My Academic Background
        </p>

        <h2 className="text-4xl sm:text-5xl font-bold">
          My <span className="text-blue-500">Education</span>
        </h2>

        <p className="text-gray-400 mt-4 max-w-xl mx-auto">
          My educational journey and academic qualifications.
        </p>

      </div>

      {/* Timeline */}
      <div className="max-w-3xl mx-auto relative">

        {/* Vertical Line */}
        <div className="absolute left-3 sm:left-5 top-2 bottom-2 w-0.5 bg-blue-500/50"></div>

        <div className="space-y-10">

          {education.map((item, index) => (

            <div key={index} className="relative pl-10 sm:pl-16">

              {/* Timeline Dot */}
              <div className="absolute left-0 sm:left-2 top-6 w-6 h-6 rounded-full bg-blue-500 border-4 border-[#020817] shadow-[0_0_15px_rgba(150,150,187,0.5)]"></div>

              {/* Education Card */}
              <div className="bg-[#020817] border border-gray-800 rounded-xl p-5 sm:p-7 hover:border-blue-500 hover:-translate-y-1 transition duration-300">

                <span className="inline-block text-blue-400 bg-blue-500/10 px-4 py-1 rounded-full text-sm mb-4">
                  {item.year}
                </span>

                <h3 className="text-xl sm:text-2xl font-bold mb-2">
                  {item.degree}
                </h3>

                <h4 className="text-blue-500 font-medium mb-3">
                  {item.field}
                </h4>

                <p className="text-gray-400 text-sm sm:text-base">
                  {item.college}
                </p>

                <p className="text-gray-300 mt-3 text-sm">
                  {item.score}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Education
