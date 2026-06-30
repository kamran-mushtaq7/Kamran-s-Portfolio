import { FaArrowRight } from "react-icons/fa6"
import { useRef, useState } from 'react'        // ✅ missing imports
import emailjs from '@emailjs/browser'           // ✅ missing import

const Contact = () => {

  const formRef = useRef()                       // ✅ formRef was missing
  const [status, setStatus] = useState('idle')  // ✅ status state was missing

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')



   
    
    console.log('Service ID:', import.meta.env.VITE_EMAILJS_SERVICE_ID)
    console.log('Template ID:', import.meta.env.VITE_EMAILJS_TEMPLATE_ID)
    console.log('Public Key:', import.meta.env.VITE_EMAILJS_PUBLIC_KEY)

    





    emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      formRef.current,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    .then(() => {
      setStatus('success')
      formRef.current.reset()
    })
    .catch(() => {
      setStatus('error')
    })
  }

  return (
    <>
    <div id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Get In <span className="text-teal-800">Touch</span>
          </h1>
          <p className="mb-2">Have a project in mind or want to discuss potential opportunities?</p>
        </div>

        {/* Form */}
        <div className="max-w-3xl mx-auto">
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">

            {/* Name & Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <input
                  name="name"
                  type="text"
                  required
                  className="px-4 py-3 w-full border border-zinc-500 rounded outline-none dark:bg-gray-800 dark:border-gray-600 dark:placeholder:text-gray-400"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <input
                  name="email"
                  type="email"
                  required
                  className="px-4 py-3 w-full border border-zinc-500 rounded outline-none dark:bg-gray-800 dark:border-gray-600 dark:placeholder:text-gray-400"
                  placeholder="Enter Your Email"
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <input
                name="subject"
                type="text"
                required
                className="px-4 py-3 w-full border border-zinc-500 rounded outline-none dark:bg-gray-800 dark:border-gray-600 dark:placeholder:text-gray-400"
                placeholder="Subject Here"
              />
            </div>

            {/* Message */}
            <div>
              <textarea                           
                name="message"
                required
                className="px-4 py-3 w-full h-40 border border-zinc-500 rounded outline-none dark:bg-gray-800 dark:border-gray-600 dark:placeholder:text-gray-400 resize-none"
                placeholder="Message Here"
              />
            </div>

            {/* Button */}
            <div className="flex items-center justify-center">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="flex items-center gap-2 px-8 py-4 bg-zinc-800 text-white cursor-pointer transition rounded-full hover:bg-teal-700 disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
                <FaArrowRight className="text-sm" />
              </button>
            </div>

            {/* Feedback messages */}
            {status === 'success' && (
              <p className="text-green-500 text-center">Message sent! I'll get back to you soon.</p>
            )}
            {status === 'error' && (
              <p className="text-red-500 text-center">Something went wrong. Please try again.</p>
            )}

          </form>
        </div>
      </div>
    </div>
    </>
  )
}

export default Contact