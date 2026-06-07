import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const partners = [
  { id: 1, image: "/shared/partners/alwatania.png", name: "شركة الوطنية" },
  { id: 2, image: "/shared/partners/almarai.jpg", name: "شركة المراعي" },
  { id: 3, image: "/shared/partners/dunkin.jpg", name: "شركة دانكن" },
  { id: 4, image: "/shared/partners/NADEC.png", name: "شركة نادك" },
  { id: 5, image: "/shared/partners/jouf.png", name: "جامعة الجوف" },
  { id: 6, image: "/shared/partners/printerjouf.jpg", name: "مطبعة الجوف" },
  { id: 7, image: "/shared/partners/aldrees.png", name: "بنزينة الدريس" },
  { id: 8, image: "/shared/partners/alothaim.png", name: "شركة العثيم" },
  { id: 9, image: "/shared/partners/SADAFCO.jpeg", name: "شركة سدافكو" },
  { id: 10, image: "/shared/partners/kudu.jpg", name: "شركة كودو" },
  { id: 11, image: "/shared/partners/Al-Tazaj.jpg", name: "مطاعم الطازج" },
  {
    id: 12,
    image: "/shared/partners/mostashfa-abdallah.jpg",
    name: "الملك عبدالعزيز",
  },
  { id: 13, image: "/shared/partners/carrefour.jpg", name: "كارفور ماركت" },
  {
    id: 14,
    image: "/shared/partners/alromansiah.png",
    name: "مطاعم الرومانسية",
  },
];

const PartnersSlider = () => {
  return (
    <section
      className="py-8 relative  px-4 overflow-hidden"
      dir="rtl"
    >
      {/* السلايدر */}
      <div className="max-w-7xl mx-auto px-4">
        {/* العنوان */}
        <h2 className="text-xl md:text-2xl  text-gray-800 relative inline-block mb-8">
          شركاؤنا
          <span className="block h-1 w-10 bg-green-500 rounded-xl absolute  bottom-[-15px]"></span>
        </h2>
        <Swiper
          modules={[Autoplay]}
          dir="rtl"
          spaceBetween={16}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
            1280: { slidesPerView: 6 },
          }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          className="pb-8"
        >
          {partners.map((partner) => (
            <SwiperSlide key={partner.id}>
              <div className="bg-white cursor-pointer rounded-2xl shadow-md p-2 flex flex-col items-center justify-center transition-transform duration-300 hover:scale-105">
                <div className="w-20 h-20  flex items-center justify-center mb-2">
                  <img
                    src={partner.image}
                    alt={partner.name}
                    className="h-12 sm:h-16 md:h-20 object-contain"
                  />
                </div>
                <h3 className="text-xs sm:text-sm md:text-base text-gray-700 mt-2 truncate">
                  {partner.name}
                </h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default PartnersSlider;
