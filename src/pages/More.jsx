import React from "react";
import { ArrowLeft } from "lucide-react";
import { Link, Links, useNavigate } from "react-router-dom";
import { Header } from "../components/Header";

export const More = () => {

  return (
    <div className="min-h-screen bg-gray-50 ">
   
      <Header title={"المزيد"}></Header>
      {/* Content */}
      <div className="  max-w-7xl mx-auto px-4 pt-20 md:pt-2">
        <ul className="flex flex-col gap-4  ">
          <li>
            <Link
              to="/contact"
              className="block w-full bg-white p-4 rounded-lg shadow hover:bg-green-50 transition"
            >
              اتصل بنا
            </Link>
          </li>
          {/* ممكن تضيف روابط تانية هنا */}
        </ul>
      </div>
    </div>
  );
};
