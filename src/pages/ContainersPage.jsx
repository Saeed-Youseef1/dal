import React from "react";
import { useParams } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
const bins = [
  {
    name: "حاوية 2 ياردة",
    size: "(1.5*1*1)",
    image: "/shared/containers/2 يارده.jpg",
    description: [
      "مصنوعة من الصاج الاسود عالي الجودة سماكة 2 ملم",
      "الدعامات والتقويات مصنوعة من الصاج الاسود سماكة 3 ملم",
      "لحام كامل للحاوية لتحمل ظروف العمل القصوى",
      "سيخ التفريغ 32 ملم مجدول مشرشر لتسهيل عملية رفع الحاوية وتفريغها في المكبس",
      "الحاوية على أربع كفرات حديد اثنين ثابت واثنين متحرك لتسهيل حركة الحاوية",
      "مقابض جانبية لسهولة حركة الحاوية",
      "يتم تفرغ الحاوية بواسطة سيارات مكابس الهيدروليك",
      "يتم دهان الحاويات بدهان عالي الجودة",
    ],
  },
  {
    name: "حاوية 4 ياردة",
    size: "(2*1.15*1.22)",
    image: "/shared/containers/4 يارده.jpg",
    description: [
      "الصاج الأرضي والجانبي والخلفي والأمامي صاج اسود سابك سماكة 3 ملم",
      "الجسر العلوي للحاوية جسور يو تشنال 100×50 ملم",
      "أربع خطافات جانبية للحاوية 32 ملم مجدول لسهول الرفع والتنزيل",
      "هوك خلفي للحاوية مقاس 80×8 ملم مزود بمبروم سماكة 32ملم مجدول لسهولة التفريغ",
      "سيخ التفريغ 32 ملم مجدول",
      "لحام كامل داخل وخارج الحاوية لتحمل ظروف العمل القصوى",
      "تفرغ الحاوية بواسطة سيارات المكابس",
      "يتم دهان الحاويات بدهان عالي الجودة",
    ],
  },
  {
    name: "حاوية 6 ياردة",
    size: "(3*1.6*1.22)",
    image: "/shared/containers/6 يارده.jpg",
    description: [
      "الصاج الأرضي والجانبي والخلفي والأمامي صاج اسود سماكة 3 ملم",
      "الجسر العلوي للحاوية جسور يو تشنال 50×100 ملم الزوايا الأرضية زاوية مقاس 444 ملم",
      "أربع خطافات جانبية للحاوية 32 ملم مجدول السهول الرفع والتنزيل",
      "هوك خلفي للحاوية مقاس 808 ملم مزود بمبروم سماكة 32 ملم مجدول السهولة التفريغ",
      "سيخ التفريغ 32 ملم مجدول لحام كامل داخل وخارج الحاوية لتحمل ظروف العمل القصوى",
      "تفرغ الحاوية بواسطة سيارات المكابس",
      "يتم دهان الحاويات بدهان عالي الجودة",
    ],
  },
  {
    name: "حاوية 20 ياردة",
    size: "(1.72*3.58)",
    image: "/shared/containers/20 يارده.jpg",
    description: [
      "الصاج الجانبي سماكة 4 ملم سابك ذات جودة عالية",
      "الصاج الأرضي سماكة 5 ملم سابك ذات جودة عالية",
      "الشاصيه أو الكمر جسر يوتشنال صب 20075 ملم ثقيل سماكة وملم",
      "القوائم الجانبية جسور يوتشنال صب 7540 ملم",
      "مفصلات الباب صاج سابك سماكة 20 ملم ذات جودة عالية",
      "الباب سماكة 4 ملي قطعة واحدة مدعم بيو 14 سم",
      "لحام كامل داخل وخارج الحاوية لتحمل ظروف العمل القصوى",
      "مبروم سماكة 43 ملم مخارط صلب لسهولة حركة الحاوية",
      "خطافات جانبية لربط الشراع",
      "يتم دهان الحاويات بدهان عالي الجودة",
    ],
  },
];

const ContainerDetail = () => {
  const { id } = useParams(); // هنا ناخد الـ index من الرابط
  const bin = bins[id]; // نجيب الحاوية المطلوبة
  const navigate = useNavigate();

  if (!bin) {
    return (
      <div className="max-w-7xl mx-auto py-16 px-6 text-center">
        <h2 className="text-2xl font-bold text-red-500">الحاوية غير موجودة</h2>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-7xl mx-auto  px-4" dir="rtl">
        {/* Header */}
        <div className="fixed md:relative  top-0 left-0 right-0  bg-white md:bg-transparent shadow md:shadow-none">
          <div className="max-w-7xl mx-auto flex items-center gap-4 p-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-full hover:bg-gray-200 transition"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <h1 className="text-lg font-semibold text-gray-800">
              مزيد عن الحاوية{" "}
            </h1>
          </div>
        </div>
        {/* الحاوية الرئيسية */}
        <div className="pt-[85px] md:pt-2">
          <div className="flex flex-col md:flex-row items-center bg-white rounded-2xl  shadow overflow-hidden ">
            {/* صورة الحاوية */}
            <div className="md:w-1/2 w-full flex justify-center p-6 ">
              <img
                src={bin.image}
                alt={bin.name}
                className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-2xl shadow-sm"
              />
            </div>

            {/* محتوى الحاوية */}
            <div className="md:w-1/2 w-full p-6 md:p-10 flex flex-col justify-between">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800">
                  {bin.name}
                </h2>
                <p className="text-gray-600 text-lg md:text-xl">
                  المقاس: <span className="font-semibold">{bin.size}</span>
                </p>

                <ul className="space-y-2">
                  {bin.description.map((desc, i) => (
                    <li
                      key={i}
                      className="flex items-start text-gray-700 text-base md:text-lg"
                    >
                      <CheckCircle
                        className="text-green-600 ml-3 mt-1 flex-shrink-0"
                        size={18}
                      />
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContainerDetail;
