import React from "react";
import { Link } from "react-router-dom";

const AboutSection = () => {
  return (
    <section className="relative z-10 bg-white  py-10 flex  items-center justify-center">
 
      <div className=" text-center px-6">
       
        <p className="text-gray-700 max-w-xl mx-auto mb-8">
          نحن ملتزمون بتقديم أفضل الخدمات في مجال تأجير الحاويات وإدارة
          النفايات، بخبرة وكفاءة لضمان رضا عملائنا.
        </p>
        <Link
          to="/about"
          className="bg-green-600 text-white text-[14px] font-semibold px-8  py-2 rounded-full shadow-lg hover:bg-green-700 hover:scale-105 transition transform"
        >
          مزيد عنا
        </Link>
      </div>
    </section>
  );
};

export default AboutSection;
