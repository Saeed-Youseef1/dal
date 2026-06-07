import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const HeroSection = () => {
    const { user } = useAuth();

  return (
    <section
      className=" min-h-[95vh] md:min-h-[87vh] bg-cover bg-[50%_0%] flex items-center justify-center text-white"
      style={{ backgroundImage: "url('/shared/company2.png')" }}
    >
      <div className="fixed md:relative z-50 block  md:hidden top-0 left-0 right-0   bg-white md:bg-transparent shadow md:shadow-none">
        <div className="max-w-7xl mx-auto flex items-center gap-4 p-4">
          <h1 className="text-lg font-semibold text-gray-800">الرئيسية</h1>
        </div>
      </div>
      {/* <h2 className="absolute top-3 right-2 text-gray-200 text-[16px] z-40" >الصفحة الرئيسية</h2> */}
      <div className="absolute  left-0 right-0 bottom-0 top-0 md:top-[90px] bg-black bg-opacity-75"></div>

      <div className="relative text-center  px-4">
        <p className="text-2xl max-w-[600px] mx-auto mb-4">مرحبا بك في</p>
        <span className="block w-[50px] md:mx-auto  h-[2px] rounded-full bg-gray-100 mb-5 mt-4 mx-auto"></span>

        <h1 className="text-2xl text-center  md:text-[40px] font-extrabold text-green-400 mb-6 leading-[1.75]">
          مؤسسة دليل المدن للحاويات والخدمات البيئية!
        </h1>

        <p className="text-[16px] md:text-lg text-center  max-w-4xl mx-auto mb-8">
          مؤسسة دليل المدن متخصصة في تأجير حاويات النفايات والهدم بمنطقة الجوف،
          لتلبية احتياجات الأفراد والشركات والمصانع. نحرص على فريق عمل متميز،
          خدمة العملاء، والمعدات اللازمة، إيمانًا بأهمية الحفاظ على بيئة نظيفة
          ومستدامة.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center mt-6">
          {/* {!user && (
            <Link
              to="/login"
              className=" text-center bg-green-600 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:bg-green-700 transition transform hover:scale-105"
            >
              سجل دخولك الان
            </Link>
          )} */}
          <Link
            to="requestContract"
            className="  text-center bg-gray-200 text-gray-800 px-6 py-3 rounded-xl font-semibold shadow-md hover:bg-gray-300 transition transform hover:scale-105"
          >
            اطلب عقد جديد
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
