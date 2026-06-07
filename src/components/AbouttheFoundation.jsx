import { FaEye, FaBullhorn, FaBullseye } from "react-icons/fa";

const AbouttheFoundation = () => {
  return (
    <section  className="py-8 pb-20  text-center">
      <div className="container mx-auto px-4 grid grid-cols-1 sm:grid-cols-3 gap-8">
        {/* Vision */}
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition duration-300 group hover:-translate-y-2 cursor-pointer hover:bg-green-50 border-b-4 border-transparent hover:border-green-500">
          <div className="text-green-500 text-5xl flex justify-center mb-4 group-hover:scale-110 transition duration-300">
            <FaEye />
          </div>
          <h3 className="text-xl font-semibold text-green-600 mb-3">رؤيتنا</h3>
          <p className="text-gray-600 leading-relaxed text-[15px]">
            أن نكون الشركة الرائدة والمفضلة في مجال تأجير الحاويات، من خلال تقديم حلول بيئية مبتكرة تساهم في الحفاظ على نظافة المدن وجودة الحياة.
          </p>
        </div>
        {/* Message */}
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition duration-300 group hover:-translate-y-2 cursor-pointer hover:bg-orange-50 border-b-4 border-transparent hover:border-orange-500">
          <div className="text-orange-500  text-5xl flex justify-center mb-4 group-hover:scale-110 transition duration-300">
            <FaBullhorn />
          </div>
          <h3 className="text-xl font-semibold text-orange-600 mb-3">رسالتنا</h3>
          <p className="text-gray-600 leading-relaxed text-[15px]">
            تقديم خدمات تأجير حاويات النفايات بمستوى عالٍ من الجودة والموثوقية، مع الالتزام الكامل بالمعايير البيئية والصحية، بما يدعم التنمية المستدامة ويعزز وعي المجتمع.
          </p>
        </div>
        {/* Goals */}
        <div className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition duration-300 group hover:-translate-y-2 cursor-pointer hover:bg-blue-50 border-b-4 border-transparent hover:border-blue-500">
          <div className="text-blue-500 text-5xl flex justify-center mb-4 group-hover:scale-110 transition duration-300">
            <FaBullseye />
          </div>
          <h3 className="text-xl font-semibold text-blue-600 mb-3">أهدافنا</h3>
          <p className="text-gray-600 leading-relaxed text-[15px]">
            توفير حلول مرنة وآمنة لتجميع ونقل النفايات والمساهمة في الحفاظ على نظافة البيئة والمظهر الحضاري وتحقيق رضا العملاء من خلال خدمات سريعة بأسعار منافسة.
          </p>
        </div>
      </div>  
    </section>
  );
};

export default AbouttheFoundation;
