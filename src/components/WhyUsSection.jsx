import React from "react";
import { FaMoneyBillWave, FaBoxOpen, FaClock, FaPhoneAlt, FaHandshake } from "react-icons/fa";

const WhyUsSection = () => {
  const points = [
    { text: "أسعار منافسة لتأجير الحاويات في منطقة الجوف وضواحيها.", icon: <FaMoneyBillWave className="text-green-400 text-2xl ml-3" /> },
    { text: "مقاسات مختلفة ودقيقة تلبى احتياجاتكم من حاويات النفايات والأنقاض.", icon: <FaBoxOpen className="text-green-400 text-2xl ml-3" /> },
    { text: "مواعيد دقيقة في التوصيل والرفع.", icon: <FaClock className="text-green-400 text-2xl ml-3" /> },
    { text: "سهولة الطلب والتأجير والتواصل.", icon: <FaPhoneAlt className="text-green-400 text-2xl ml-3" /> },
    { text: "أسعار خاصة للعقود والشركات مع مرونة في السداد.", icon: <FaHandshake className="text-green-400 text-2xl ml-3" /> },
  ];

  return (
    <section id="why-us" className="py-12  bg-gray-800 text-right" dir="rtl">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-green-400 mb-8">لماذا دليل المدن؟</h2>
        <ul className="space-y-5">
          {points.map((point, index) => (
            <li key={index} className="flex items-start text-gray-200 text-lg">
             {point.icon && (
                <span className="text-green-400 text-xl md:text-2xl ml-3">
                    {point.icon}
                </span>
                )}
              <span>{point.text}</span>
            </li>
          ))}
        </ul>
      </div>
      
    </section>
  );
};

export default WhyUsSection;
