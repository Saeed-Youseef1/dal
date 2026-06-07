import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 text-center">
      <h1 className="text-6xl font-bold text-green-600 mb-6">404</h1>
      <p className="text-xl mb-4">عذراً، الصفحة غير موجودة!</p>
      <Link
        to="/"
        className="mt-4 inline-block px-6 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 transition"
      >
        العودة للصفحة الرئيسية
      </Link>
    </div>
  );
};

export default NotFound;
