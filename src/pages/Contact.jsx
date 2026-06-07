import React from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Follow } from "../components/Follow";

const branches = [
  {
    city: "سكاكا",
    address: "شارع الامام محمد بن سعود، حي الزهور بجوار سوبر ماركت دايمة",
    map: "https://www.google.com/maps/place/%D8%AD%D8%A7%D9%88%D9%8A%D8%A7%D8%AA+%D8%AF%D9%84%D9%8A%D9%84+%D8%A7%D9%84%D9%85%D8%AF%D9%86+%D8%B3%D9%83%D8%A7%D9%83%D8%A7%E2%80%AD/@29.9271355,40.2044708,799m/data=!3m1!1e3!4m6!3m5!1s0x1572b9006e044d5f:0x8d7866aa78abed21!8m2!3d29.9287984!4d40.2028839!16s%2Fg%2F11yc64hhl5?authuser=0&entry=tts&g_ep=EgoyMDI1MDUwMy4wIPu8ASoASAFQAw%3D%3D&skid=7bc9d415-65ca-4757-8967-a6711f4b662e", // استبدل باللينك الحقيقي
    phones: ["0558112004", "0505632034"],
  },
  {
    city: "القريات",
    address: "شارع الفرسان، حي الرواد بجوار مصنع السهول الخضراء",
    map: "https://www.google.com/maps/place/%D8%AF%D9%84%D9%8A%D9%84+%D8%A7%D9%84%D9%85%D8%AF%D9%86%E2%80%AD/@31.3426277,37.3997167,787m/data=!3m2!1e3!4b1!4m6!3m5!1s0x15100f00478e738d:0x669b175aacc86bc9!8m2!3d31.3426231!4d37.3971418!16s%2Fg%2F11vpz9mk39?authuser=0&entry=tts&g_ep=EgoyMDI1MDUwMy4wIPu8ASoASAFQAw%3D%3D&skid=8366fd9a-b1fb-47dc-a30a-1a681dfc0a31",
    phones: ["0538683335", "0501499582"],
  },
  {
    city: "دومة الجندل",
    address: "طريق الملك سعود، حي الخالدية امام بلدية محافظة دومة الجندل",
    map: "https://www.google.com/maps/place/%D8%AA%D8%A3%D8%AC%D9%8A%D8%B1+%D8%AD%D8%A7%D9%88%D9%8A%D8%A7%D8%AA+%D9%88%D8%A7%D9%86%D9%82%D8%A7%D8%B6+%D8%AF%D9%84%D9%8A%D9%84+%D8%A7%D9%84%D9%85%D8%AF%D9%86%E2%80%AD/@29.8061506,39.8675443,200m/data=!3m1!1e3!4m6!3m5!1s0x150d2fde3906a941:0xd4b849db334d3743!8m2!3d29.8061647!4d39.86761!16s%2Fg%2F11v03nmnw9?authuser=0&entry=tts&g_ep=EgoyMDI1MDUwMy4wIPu8ASoASAFQAw%3D%3D&skid=38e2a452-4426-488d-b187-58f2982fbbf2",
    phones: ["0530287778"],
  },
  {
    city: "طبرجل",
    address: "خلف المحكمة العامة بطبرجل بجوار مؤسسة أمجاد للأعلاف",
    map: "https://www.google.com/maps/place/30%C2%B029'55.4%22N+38%C2%B013'24.0%22E/@30.4985726,38.2234699,199m/data=!3m1!1e3!4m4!3m3!8m2!3d30.4987212!4d38.2233415?entry=ttu&g_ep=EgoyMDI1MDYyOS4wIKXMDSoASAFQAw%3D%3D",
    phones: ["0508340017", "0502038957"],
  },
];

export const Contact = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="fixed md:relative  top-0 left-0 right-0  bg-white md:bg-transparent shadow md:shadow-none">
        <div className="max-w-7xl mx-auto flex items-center gap-4 p-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-gray-200 transition"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h1 className="text-lg font-semibold text-gray-800">اتصل بنا</h1>
        </div>
      </div>

      {/* Branches */}
      <div className="p-4 flex flex-col gap-4 pt-[85px] md:pt-2 max-w-7xl mx-auto ">
        {branches.map((branch, idx) => (
          <div key={idx} className="bg-white p-4 rounded-xl shadow">
            <h2 className="text-green-700 font-bold text-lg mb-2">
              {branch.city}
            </h2>
            <p className="text-gray-700 mb-2">{branch.address}</p>
            <a
              href={branch.map}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600  mb-2 inline-block"
            >
              عرض الموقع على الخريطة
            </a>
            <div className="flex flex-col gap-1 mt-2">
              {branch.phones.map((phone, i) => (
                <a
                  key={i}
                  href={`tel:${phone}`}
                  className="text-gray-800 bg-gray-100 px-3 py-2 rounded-lg hover:bg-green-50 transition"
                >
                  📞 {phone}
                </a>
              ))}
            </div>
          </div>
        ))}
        <Follow></Follow>
      </div>

      
    </div>
  );
};
