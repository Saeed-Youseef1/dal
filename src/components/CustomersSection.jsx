import React, { useState, useEffect } from "react";
import { FaUsers } from "react-icons/fa";

const testimonials = [
  "خدمة ممتازة وسريعة جدًا، الحاوية وصلت نظيفة ومرتبة وفي الوقت اللي اتفقنا عليه بالضبط، وتعامل الشباب كان محترم وراقي جدًا، وما قصروا معنا أبد.",
  "صراحة شغلهم نظيف ومرتب، طلبت حاوية قبل المغرب وجتني بنفس اليوم، والشباب تواصلوا قبل يوصلون، وتعاملهم مرة يفتح النفس وسعرهم حلو.",
  "أفضل شركة تعاملت معاها بهالمجال، حريصين جدًا على المواعيد والحاويات دايم نظيفة وجديدة، وحتى العمال محترمين وراعين ذوق وتعامل.",
  "فريق العمل متعاون لأبعد درجة، تواصلهم سريع جدًا ودايم جاهزين وقت الطلب، حتى بعد ما خلصنا جونا في الوقت المتفق عليه وشالوا الحاوية.",
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );

  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl md:text-2xl  text-gray-800 relative inline-block mb-8">
          آراء العملاء
          <span className="block h-1 w-12 bg-green-500 rounded-xl absolute bottom-[-12px] "></span>
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
        {/* Counter */}
        <div className="flex flex-col  items-center justify-center bg-white p-8 rounded-xl shadow-md w-full md:w-1/3">
          <FaUsers className="text-green-600 text-4xl mb-2" />
          <h2 className="text-3xl font-bold text-green-700">3150+</h2>
          <p className="text-gray-600 mt-1 text-center">عميل يثق في خدماتنا</p>
        </div>

        {/* Testimonial */}
        <div className="relative w-full md:w-2/3 bg-white rounded-2xl shadow-md p-6 md:p-10 flex flex-col items-center text-center">
          <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-6">
            “{testimonials[current]}”
          </p>

          {/* Navigation Buttons */}
          <div className="flex gap-4">
            <button
              onClick={prev}
              className="bg-green-100 text-green-700 rounded-full p-2 hover:bg-green-200 transition"
            >
              &#8592;
            </button>
            <button
              onClick={next}
              className="bg-green-100 text-green-700 rounded-full p-2 hover:bg-green-200 transition"
            >
              &#8594;
            </button>
          </div>

          {/* Dots */}
          <div className="flex gap-2 mt-4">
            {testimonials.map((_, i) => (
              <span
                key={i}
                className={`w-3 h-3 rounded-full ${
                  current === i ? "bg-green-600" : "bg-gray-300"
                }`}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
