import React from "react";
import { motion } from "framer-motion";
import { Link, Links, NavLink } from "react-router-dom";
import { Header } from "../components/Header";
import AbouttheFoundation from "../components/AbouttheFoundation";
import { Follow } from "../components/Follow";
import WhyUsSection from "../components/WhyUsSection";

const About = () => {
  return (
    <section id="about" className="relative text-center  overflow-hidden">
      {/* Header */}
      <Header title={"من نحن"}></Header>

      <div className="container mx-auto  px-4 flex flex-col md:flex-row-reverse items-center text-right  pt-20 md:pt-2">
        <div
          className="md:w-1/2 flex justify-center mb-2 md:justify-end"
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <img
            src="/shared/dealicon.png"
            alt="صورة توضيحية"
            className="w-full max-w-md rounded-[50%]"
          />
        </div>
        <div
          className="md:w-1/2"
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <div className="flex items-center mb-4 space-x-8  w-full">
            <div className="w-1 h-10 ml-2 bg-gradient-to-b from-green-500 to-green-800"></div>
            <h2 className="text-2xl hover:text-green-600 transition  text-gray-800  relative inline-block">
              مؤسسة دليل المدن
            </h2>
          </div>
          <p className="mb-6 text-gray-600 text-lg">
            مؤسسة دليل المدن متخصصة في تأجير الحاويات بمنطقة الجوف، تأسست
            تماشياً مع رؤية المملكة الجديدة 2030 والتطورات الاقتصادية، تقوم
            الشركة بتأجير حاويات النفايات ومخلفات الهدم والبناء والأنقاض بمقاسات
            متنوعة لتلبي كافة احتياجات الأفراد والشركات والمصانع، وأهم ما حرصت
            عليه مؤسستنا توفير فريق عمل متميز والعناية بالعملاء وتوفير
            الإمكانيات والمعدات اللازمة لأداء المهام. ايماناً منا بجدوى الحفاظ
            على المدينة كونها الشريك الأساسي الذي يضمن لنا حياة سليمة والحفاظ
            على بيئتنا مستدامة ونظيفة.
          </p>
          <div className="flex space-x-4 pace-x-reverse">
            <Link
              href="#container"
              className="bg-white border hover:text-white   hover:bg-green-600 border-green-600 text-green-600 px-6 py-2 rounded-lg  transition"
            >
              اتصل بنا
            </Link>
          </div>
        </div>
      </div>
      <AbouttheFoundation></AbouttheFoundation>
      <WhyUsSection></WhyUsSection>
      <Follow></Follow>
    </section>
  );
};

export default About;
