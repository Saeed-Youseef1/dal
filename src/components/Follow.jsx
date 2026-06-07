import React from 'react'
import { FaFacebook, FaTiktok, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
export const Follow = () => {
  return (
    <div className="gap-1 flex flex-col items-center py-4">
      {/* قسم تابعنا */}
      <h3 className="text-xl text-gray-500 mb-2">تابعنا</h3>
      <ul className="mt-2 flex gap-4 items-center">
        <li>
          <a
            href="https://www.facebook.com/profile.php?id=61573581116759"
            target="_blank"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-[#1877F2] transition-colors duration-300 text-[#1877F2] hover:text-white"
          >
            <FaFacebook className="w-5 h-5" />
          </a>
        </li>
        <li>
          <a
            href="https://www.tiktok.com/@dalelalmodon"
            target="_blank"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-black transition-colors duration-300 text-black hover:text-white"
          >
            <FaTiktok className="w-5 h-5" />
          </a>
        </li>
        <li>
          <a
            href="https://wa.me/966505632034?text=مرحباً%20أريد%20التواصل%20معك"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-[#25D366] transition-colors duration-300 text-[#25D366] hover:text-white"
          >
            <FaWhatsapp className="w-5 h-5" />
          </a>
        </li>
        <li>
          <a
            href="mailto:eelhefta@gmail.com"
            target="_blank"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-orange-500 transition-colors duration-300 text-orange-500 hover:text-white"
          >
            <MdEmail className="w-5 h-5" />
          </a>
        </li>
      </ul>
    </div>
  );
}
