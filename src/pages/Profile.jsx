import React, { useEffect, useState } from "react";
import { Header } from "../components/Header";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import supabase from "../lib/supabaseClient";
import { Route } from "lucide-react";
import { BarChart, Users, UserPlus, CreditCard, FileText } from "lucide-react";

export const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;

      const { data, error } = await supabase
        .from("profiles") 
        .select("*")
        .eq("user_id", user.id)
        .single(); 
      if (error) {
        setError("حدث خطأ أثناء جلب البيانات.");
      } else {
        setProfile(data);
      }
      setLoading(false);
    };

    fetchProfile();
  }, [user]);

  if (!user || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
          className="h-12 w-12 border-4 border-green-500 border-t-transparent rounded-full"
        ></motion.div>
      </div>
    );
  }

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title={"حسابي"} />

      <div className="max-w-7xl pt-20 md:pt-2 px-3 lg:px-6 mx-auto">
        <p className="text-green-900 mb-3 font-medium">المعلومات الشخصية</p>
        {error && <p className="text-red-600 mb-3">{error}</p>}

        <div className="bg-gray-100 rounded-lg p-4 grid grid-cols-1 md:grid-cols-2 gap-2">
          <p className="truncate">الاسم: {profile?.name || "-"}</p>
          {profile?.role == "client" && (
            <p className="truncate">
              الجوال: <span dir="ltr">{profile?.phone || "-"}</span>
            </p>
          )}

          <p className="truncate">الايميل: {profile?.email || "-"}</p>
          {profile?.role == "client" && (
            <p className="truncate">العنوان: {profile?.address || "-"}</p>
          )}
          {profile?.role == "client" && (
            <p className="truncate">الفرع: {profile?.branch || "-"}</p>
          )}
          {profile?.role == "client" && (
            <p className="truncate">
              المبلغ الكلي: {profile?.contract_cost || "-"} ريال
            </p>
          )}
          {profile?.role == "client" && (
            <p className="truncate">
              نهاية العقد: {profile?.contract_end || "-"}
            </p>
          )}
          {profile?.role == "client" && (
            <p className="truncate">
              المبلغ المتبقي: {profile?.amount_remaining || "-"} ريال
            </p>
          )}

          {profile?.role == "client" && (
            <p className="truncate">
              عدد الشهور المستحقة: {profile?.number_months || "-"}
            </p>
          )}
          {profile?.role !== "client" && (
            <p className="truncate">الدور : {profile?.role || "-"}</p>
          )}
        </div>
      </div>

      {profile?.role == "client" && (
        <div>
          <div className="max-w-7xl mx-auto px-4 mt-4">
            <p className="text-green-900 mb-3 font-medium">الفواتير المستحقة</p>
            // هنا
          </div>
          <div className="max-w-7xl mx-auto px-4 mt-4">
            <p className="text-green-900 mb-3 font-medium"> الفواتير القادمة</p>
            // هنا
          </div>
          <div className="max-w-7xl mx-auto px-4 mt-4">
            <p className="text-green-900 mb-3 font-medium">الفواتير المدفوعة</p>
            // هنا
          </div>
        </div>
      )}
      {profile?.role !== "client" && (
        <div className="max-w-7xl mx-auto px-4 mt-6">
          <p className="text-green-900 mb-4 font-semibold text-lg">
            لوحة التحكم
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {/* الاحصائيات */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-xl shadow p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-green-50 transition"
            >
              <Link to="/admin/stats" className="flex flex-col items-center">
                <BarChart className="text-green-600 mb-2" />
                <span className="font-medium text-gray-800">الاحصائيات</span>
              </Link>
            </motion.div>

            {/* المستخدمين */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-xl shadow p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-green-50 transition"
            >
              <Link to="/admin/users" className="flex flex-col items-center">
                <Users className="text-green-600 mb-2" />
                <span className="font-medium text-gray-800">المستخدمين</span>
              </Link>
            </motion.div>

            {/* إضافة مستخدمين */}
            {profile?.role !== "collector" &&
              profile?.role !== "accountant" &&
              profile?.role !== "super_accountant" && (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-xl shadow p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-green-50 transition"
                >
                  <Link
                    to="/profile/addUser"
                    className="flex flex-col items-center"
                  >
                    <UserPlus className="text-green-600 mb-2" />
                    <span className="font-medium text-gray-800">
                      إضافة مستخدمين
                    </span>
                  </Link>
                </motion.div>
              )}
            {/* طلبات العقود*/}
            {profile?.role !== "collector" &&
              profile?.role !== "accountant" &&
              profile?.role !== "super_accountant" && (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-xl shadow p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-green-50 transition"
                >
                  <Link
                    to="/profile/requests"
                    className="flex flex-col items-center"
                  >
                    <FileText className="text-green-600 mb-2 " />
                    <span className="font-medium text-gray-800">
                      طلبات العقود
                    </span>
                  </Link>
                </motion.div>
              )}

            {/* عمليات الدفع */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-xl shadow p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-green-50 transition"
            >
              <Link to="/admin/payments" className="flex flex-col items-center">
                <CreditCard className="text-green-600 mb-2" />
                <span className="font-medium text-gray-800">عمليات الدفع</span>
              </Link>
            </motion.div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-2">
        <button
          onClick={handleLogout}
          className="mt-6 text-red-600 hover:text-white px-4 py-2 rounded-lg shadow hover:bg-red-600 transition"
        >
          تسجيل الخروج
        </button>
      </div>
    </div>
  );
};
