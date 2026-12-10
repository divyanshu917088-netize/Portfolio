
import React, { useState } from 'react'

const Contact = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    console.log('Form Data:', formData)

    alert('Thank you! Your message has been submitted.')

    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    })
  }

  return (
    <section
      id="contact"
      className="min-h-screen bg-[#020817] text-white px-6 sm:px-10 md:px-16 lg:px-20 py-20"
    >

      {/* Heading */}
      <div className="text-center mb-14">

        <p className="text-blue-500 font-semibold text-lg mb-2">
          Get In Touch
        </p>

        <h2 className="text-4xl sm:text-5xl font-bold">
          Contact <span className="text-blue-500">Me</span>
        </h2>

        <p className="text-gray-400 mt-4 max-w-xl mx-auto">
          Have a project or opportunity in mind?
          Feel free to contact me.
        </p>

      </div>

      {/* Contact Form */}
      <div className="max-w-3xl mx-auto bg-[#020817] border border-gray-800 rounded-2xl p-6 sm:p-10">

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            <div>
              <label className="block text-gray-300 mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full bg-[#020817] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-red-500 transition"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full bg-[#020817] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-blue-500 transition"
              />
            </div>

          </div>

          {/* Phone & Subject */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            <div>
              <label className="block text-gray-300 mb-2">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="w-full bg-[#020817] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-blue-500 transition"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                required
                className="w-full bg-[#020817] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-blue-500 transition"
              />
            </div>

          </div>

          {/* Message */}
          <div>

            <label className="block text-gray-300 mb-2">
              Your Message
            </label>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              placeholder="Write your message here..."
              required
              className="w-full bg-[#020817] border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-blue-500 transition resize-none"
            />

          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-800 hover:bg-blue-900 text-white font-semibold py-3 rounded-lg transition duration-300"
          >
            Send Message
          </button>

        </form>

      </div>

    </section>
  )
}

export default Contact
