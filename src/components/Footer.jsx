
// Step 2: Importing the required icons
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { FiMail } from 'react-icons/fi';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111827] text-gray-300 border-t border-gray-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 py-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          
          {/* Section 1: Branding (No Change) */}
          <div className="flex flex-col space-y-4">
            <h2 className="text-xl font-bold tracking-wide text-white">
              THE-<span className="text-[#00A896]">Kamran</span>
            </h2>
            <p className="text-sm text-gray-400 max-w-sm">
              Building immersive, highly responsive websites with modern UI designs and efficient functionalities.
            </p>
          </div>

          {/* Section 2: Connect With Me (Logos Added) */}
          <div className="flex flex-col space-y-3 md:items-center">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-2">
                <span className="text-white">Connect </span>
                <span className="text-[#00A896]">With Me</span>
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a 
                    href="https://github.com/kamran-mushtaq7"  target="_blank"
                    target="_blank" 
                    rel="noreferrer" 
                    className="hover:text-[#00A896] transition-colors flex items-center gap-2 group"
                  >
                    {/* GitHub Icon - Size set via className */}
                    <FaGithub className="text-base group-hover:scale-110 transition-transform" />
                    <span>GitHub</span>
                  </a>
                </li>
                <li>
                  <a 
                    href="https://www.linkedin.com/in/kamran-ahmed-43b292281/" target="_blank"
                    target="_blank" 
                    rel="noreferrer" 
                    className="hover:text-[#00A896] transition-colors flex items-center gap-2 group"
                  >
                    {/* LinkedIn Icon */}
                    <FaLinkedinIn className="text-base group-hover:scale-110 transition-transform" />
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a 
                    href="mailto:mk8671605@example.com" 
                    className="hover:text-[#00A896] transition-colors flex items-center gap-2 group"
                  >
                    {/* Email Icon */}
                    <FiMail className="text-base group-hover:scale-110 transition-transform" />
                    <span>Email</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Section 3: Connect / CTA (No Change) */}
          <div className="flex flex-col space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
              <span className="text-white">Have </span>
              <span className="text-[#00A896]">a Project in Mind?</span>  
            </h3>
            <p className="text-sm text-gray-400">
              Let's collaborate and create something incredible.
            </p>
            <div>
              <a 
                href="#contact" 
                className="inline-flex items-center text-sm font-medium text-[#111827] bg-[#00A896] hover:bg-[#009181] px-5 py-2.5 rounded-full transition-all duration-300 shadow-md"
              >
                Let's Talk &rarr;
              </a>
            </div>
          </div>

        </div>

        {/* Horizontal Separator */}
        <div className="border-t border-gray-800 pt-8">
          {/* Copyright text perfectly centered */}
          <div className="text-center text-xs text-gray-500">
            &copy; {currentYear} THE-Kamran. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;