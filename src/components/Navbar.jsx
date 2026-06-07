"use client";

import { useState } from "react";
import {
  Home,
  User,
  X,
  Menu ,
  Layers,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, NavLink } from "react-router-dom";
import { LoginButton } from "./LoginButton";

const NavbarTop = () => {
  return (
    <nav className="hidden md:flex py-2 top-0 h-[70px] md:h-[90px]  z-50 shadow-[rgba(17,_17,_26,_0.1)_0px_0px_16px]">
      <div className="flex justify-between items-center  container px-4 mx-auto py-1">
        {/* اللوجو */}
        <Link to={"/"}>
          <img
            className="block w-auto h-[60px] border-none outline-none md:h-[65px]"
            src="/shared/logo2.png"
            alt="Logo"
          />
        </Link>

        {/* الروابط الرئيسية */}
        <ul className="hidden md:flex text-green-800 flex-row space-x-6 mt-2 text-[18px]">
          <li>
            <NavLink to="/" className="hover:text-green-600 ml-6 transition">
              الرئيسية
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className="hover:text-green-600 transition">
              من نحن
            </NavLink>
          </li>
          <li>
            <NavLink to="/services" className="hover:text-green-600 transition">
              الخدمات
            </NavLink>
          </li>

          <li>
            <NavLink to="/contact" className="hover:text-green-600 transition">
              اتصل بنا
            </NavLink>
          </li>
       
        </ul>
        {/* <LoginButton></LoginButton> */}
      </div>
    </nav>
  );
};

// Bottom Navbar للموبايل
const NavbarBottom = () => {
  const tabs = [
    { icon: <Home />, label: "الرئيسية", link: "" },
    { icon: <Layers />, label: "الخدمات", link: "services" }, // أيقونة Layers للخدمات
    // { icon: <User />, label: "حسابي", link: "profile" },
    { icon: <Menu />, label: "المزيد", link: "more" }, // أيقونة 3 خطوط
  ];


  return (
    <nav className="md:hidden py-3 fixed  z-50 bottom-0 left-0 w-full bg-white shadow-t flex justify-around rtl">
      {tabs.map((tab, index) => (
        <NavLink 
          key={tab.label}
          to={tab.link}
          className={`flex flex-col items-center text-gray-500 hover:text-green-600 transition-colors duration-200 `}
        >
          {tab.icon}
          <span className="text-xs mt-1">{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

// Main Navbar Component
const Navbar = () => {

  return (
    <>
      <NavbarTop />
      <NavbarBottom />
    </>
  );
};

export default Navbar;

