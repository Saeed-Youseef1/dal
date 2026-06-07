import React from 'react'
import { Header } from "../components/Header";

const services = [
  {
    image: "/shared/logo-services/عقد نظافه الكتروني.jpg",
    text: "إنشاء عقد نظافة إلكتروني موثق من منصة بلدي",
  },
  {
    image: "/shared/logo-services/رخص البناء.jpg",
    text: "إنشاء عقد رخص البناء (رفع مخلفات البناء والهدم والأنقاض)",
  },
  {
    image: "/shared/logo-services/رخص البلديه بلدي.jpg",
    text: "إمكانية تجديد رخص البلدية (بلدي)",
  },
  { image: "/shared/logo-services/موان.jpg", text: "استخراج رخصة موان" },
  {
    image: "/shared/logo-services/الالتزام البيئي ( البيئه ).jpg",
    text: "استخراج رخصة الالتزام البيئي (البيئة)",
  },
  {
    image: "/shared/logo-services/الدفاع المدني.jpg",
    text: "استخراج رخصة الدفاع المدني",
  },
];

export const Services = () => {

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header title={"الخدمات"}></Header>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 max-w-7xl pt-20 md:pt-2 px-3 lg:px-6 mx-auto">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-4 sm:p-6 lg:p-5 xl:p-6 flex flex-col items-center text-center shadow-md transition-transform transform hover:scale-105 cursor-pointer"
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28  bg-gradient-to-tr from-green-50 to-green-100 rounded-full flex items-center justify-center shadow-inner mb-3 sm:mb-4 lg:mb-4 xl:mb-5">
              <img
                src={service.image}
                alt={service.text}
                className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20  object-contain rounded-full"
              />
            </div>

            <p className="text-gray-700 text-sm sm:text-base lg:text-base leading-relaxed mb-1 sm:mb-2 lg:mb-2 xl:mb-3">
              {service.text}
            </p>

            <span className="block w-8 sm:w-10 lg:w-10 h-1 rounded-full bg-green-500 mt-1 sm:mt-1 lg:mt-1 xl:mt-2"></span>
          </div>
        ))}
      </div>
      <div className="max-w-7xl mt-8 mx-auto px-4">
        <h2 className="text-xl px-4 text-gray-800 relative inline-block mb-8">
          خدمات التقسيط
          <span className="block h-1 w-10 bg-green-500 rounded-xl absolute  bottom-[-15px]"></span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4   gap-6 flex-wrap">
          <div className="rounded-xl overflow-hidden shadow-lg hover:scale-105 transition cursor-pointer p-3 bg-white  flex items-center justify-center">
            <img
              src="/shared/InstallmentSection/tamara.jpg"
              alt="خدمة التقسيط 1"
              className=" object-contain"
            />
          </div>

          <div className="rounded-xl overflow-hidden shadow-lg hover:scale-105 transition cursor-pointer p-3 bg-white  flex items-center justify-center">
            <img
              src="/shared/InstallmentSection/tabby.jpg"
              alt="خدمة التقسيط 2"
              className=" object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
