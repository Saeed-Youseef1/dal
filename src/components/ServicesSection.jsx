import { motion } from "framer-motion";

const services = [
  { image: "/shared/logo-services/عقد نظافه الكتروني.jpg", text: "إنشاء عقد نظافة إلكتروني موثق من منصة بلدي" },
  { image: "/shared/logo-services/رخص البناء.jpg", text: "إنشاء عقد رخص البناء (رفع مخلفات البناء والهدم والأنقاض)" },
  { image: "/shared/logo-services/رخص البلديه بلدي.jpg", text: "إمكانية تجديد رخص البلدية (بلدي)" },
  { image: "/shared/logo-services/موان.jpg", text: "استخراج رخصة موان" },
  { image: "/shared/logo-services/الالتزام البيئي ( البيئه ).jpg", text: "استخراج رخصة الالتزام البيئي (البيئة)" },
  { image: "/shared/logo-services/الدفاع المدني.jpg", text: "استخراج رخصة الدفاع المدني" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: "easeOut"
    }
  })
};

const ServicesSection = () => {
  return (
    <div className="bg-green-50 py-20 px-6" dir="rtl">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 style={{ fontFamily: "Tajawal, sans-serif" }} className="text-4xl font-extrabold text-gray-800 relative inline-block">
          خدمات المؤسسة
          <span className="block h-1 rounded-xl w-[90px] bg-green-500 absolute left-1/2 transform -translate-x-1/2 bottom-[-15px]"></span>
          <span className="block h-4 w-4 rounded-full bg-green-600 absolute left-1/2 transform -translate-x-1/2 bottom-[-21px]"></span>
        </h2>
        <p className="text-gray-600 text-lg mt-8">نوفر مجموعة من الخدمات الخاصة والمخفضة لعملائنا الكرام.</p>
      </div>

      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {services.map((service, index) => (
          <motion.div
            key={index}
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            variants={cardVariants}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 25px rgba(16, 185, 129, 0.2)",
              transition: { duration: 0.3 }
            }}
            className="bg-white rounded-3xl cursor-pointer shadow-lg overflow-hidden p-8 flex flex-col items-center text-center transition"
          >
            <div className="w-32 h-32 bg-gradient-to-tr from-green-50 to-green-100 rounded-full flex items-center justify-center shadow-inner mb-6">
              <img
                src={service.image}
                alt={service.text}
                className="w-24 h-24 object-contain rounded-full"
              />
            </div>
            <p className="text-gray-700 text-lg leading-relaxed mb-3">{service.text}</p>
            <span className="block w-12 h-1 rounded-full bg-green-500 mt-2"></span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ServicesSection;
