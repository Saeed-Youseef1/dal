import { Link } from "react-router-dom";
import { User } from "lucide-react";

export const LoginButton = () => {
  return (
    <Link
      to="profile"
      className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg shadow-md hover:bg-green-600 transition-all duration-200 transform hover:scale-105"
    >
      <User className="w-5 h-5" />
      <span>حسابي</span>
    </Link>
  );
};
