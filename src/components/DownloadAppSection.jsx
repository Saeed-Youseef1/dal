import React from 'react';
import { motion } from 'framer-motion';

const DownloadAppSection = () => {
  return (
    <section className="bg-gradient-to-br from-green-100 to-white py-16 px-6 overflow-hidden" dir="rtl">
      <div className="max-w-6xl mx-auto flex justify-center items-center gap-12">
        
        {/* النص والأزرار */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-green-700 mb-4">حمّل تطبيقنا الآن</h2>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            احصل على تجربة سلسة وآمنة من خلال تطبيقنا على الأندرويد. تابع حساباتك، سجل مدفوعاتك، واستمتع بسهولة الاستخدام في أي وقت ومن أي مكان.
          </p>

          <div className="flex flex-wrap gap-4">
            {/* زر التحميل المباشر */}
            <a
              href="/app/app-release.apk"
              download
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl shadow-lg transition"
            >
              تحميل مباشر (APK)
            </a>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default DownloadAppSection;
