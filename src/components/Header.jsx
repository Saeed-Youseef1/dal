import React from "react";
import { ArrowLeft } from "lucide-react";
import { Link, Links, useNavigate } from "react-router-dom";

export const Header = ({title}) => {
      const navigate = useNavigate();

  return (
    <div className="fixed md:relative z-50  top-0 left-0 right-0  bg-white md:bg-transparent shadow md:shadow-none">
      <div className="max-w-7xl mx-auto flex items-center gap-4 p-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-full hover:bg-gray-200 transition"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <h1 className="text-lg font-semibold text-gray-800">{title}</h1>
      </div>
    </div>
  );}
