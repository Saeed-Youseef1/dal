import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const bins = [
  {
    name: "حاوية 2 ياردة",
    size: "(1.5*1*1)",
    image: "/shared/containers/2 يارده.jpg",
  },
  {
    name: "حاوية 4 ياردة",
    size: "(2*1.15*1.22)",
    image: "/shared/containers/4 يارده.jpg",
  },
  {
    name: "حاوية 6 ياردة",
    size: "(3*1.6*1.22)",
    image: "/shared/containers/6 يارده.jpg",
  },
  {
    name: "حاوية 20 ياردة",
    size: "(1.72*3.58)",
    image: "/shared/containers/20 يارده.jpg",
  },
];

const cardVariant = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const Containersbox = () => {
  return (
    <section className="py-10 md:py-14 bg-white relative z-10" id="container">
      <div className="max-w-7xl mx-auto px-4">
        {/* العنوان */}
        <h2 className="text-xl md:text-2xl  text-gray-800 relative inline-block mb-8">
          أنواع الحاويات
          <span className="block h-1 w-12 bg-green-500 rounded-xl absolute bottom-[-12px] "></span>
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
          {bins.map((bin, i) => (
            <motion.div
              key={i}
              variants={cardVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl overflow-hidden p-4 sm:p-5 md:p-6 bg-gray-50 shadow-md flex flex-col items-center transition duration-200"
            >
              {/* Image */}
              <img
                src={bin.image}
                alt={bin.name}
                className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 object-contain bg-white rounded-full p-1 z-10 mb-3 shadow"
              />

              {/* Text */}
              <h3 className="text-md sm:text-lg md:text-xl font-semibold mb-1 text-gray-800 z-10">
                {bin.name}
              </h3>
              <p className="text-sm sm:text-sm md:text-base mb-3 text-gray-600 z-10">
                {bin.size}
              </p>

              {/* Button */}
              <Link
                to={`/container/${i}`} // i هو الـ index للحاوية
                className="bg-green-500 text-white font-semibold py-1 px-4 rounded-full hover:bg-green-600 transition duration-200 text-sm"
              >
                عرض المزيد
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Containersbox;
