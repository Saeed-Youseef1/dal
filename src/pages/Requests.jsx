import React, { useEffect, useState } from "react";
import { Header } from "../components/Header";
import { useProfile } from "../context/ProfileContext";
import supabase from "../lib/supabaseClient";
import { motion } from "framer-motion";

export const Requests = () => {
  const { profile, loading: profileLoading } = useProfile();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      if (!profile) return;

      let query = supabase
        .from("contracts_requests")
        .select("*")
        .order("created_at", { ascending: false });

      if (profile.role === "admin") {
        query = query.eq("branch_id", profile.branch_id);
      }

      const { data, error } = await query;

      if (error) {
        console.error(error);
        setRequests([]);
      } else {
        setRequests(data);
      }

      setLoading(false);
    };

    fetchRequests();
  }, [profile]);

  if (profileLoading || loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
          className="h-12 w-12 border-4 border-green-500 border-t-transparent rounded-full"
        />
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title={"طلبات العقود"} />
      <div className="max-w-7xl mx-auto px-4 pt-20 md:pt-6">
        {requests.length === 0 ? (
          <p className="text-center py-10">لا توجد طلبات حالياً</p>
        ) : (
          <>
            {/* الجدول للشاشات الكبيرة */}
            <div className="hidden md:block overflow-x-auto">
              <table className="min-w-full bg-white shadow rounded-lg overflow-hidden">
                <thead className="bg-green-100">
                  <tr>
                    <th className="px-4 py-2 text-right">#</th>
                    <th className="px-4 py-2 text-right">الاسم / الشركة</th>
                    <th className="px-4 py-2 text-right">الجوال</th>
                    <th className="px-4 py-2 text-right">الفرع</th>
                    <th className="px-4 py-2 text-right">التاريخ</th>
                    <th className="px-4 py-2 text-right">التفاصيل</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((req, index) => (
                    <tr
                      key={req.id}
                      className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                    >
                      <td className="px-4 py-2 text-center">{index + 1}</td>
                      <td
                        className="px-4 py-2 truncate max-w-[150px]"
                        title={req.client_name}
                      >
                        {req.client_name}
                      </td>
                      <td
                        className="px-4 py-2 truncate max-w-[120px]"
                        title={req.phone}
                      >
                        {req.phone}
                      </td>
                      <td
                        className="px-4 py-2 truncate max-w-[120px]"
                        title={req.branch_name}
                      >
                        {req.branch_name}
                      </td>
                      <td className="px-4 py-2">
                        {new Date(req.created_at).toLocaleDateString()}
                      </td>
                      <td
                        className="px-4 py-2 truncate max-w-[200px]"
                        title={req.details}
                      >
                        {req.details}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* كروت للشاشات الصغيرة */}
            <div className="md:hidden flex flex-col gap-4">
              {requests.map((req, index) => (
                <div
                  key={req.id}
                  className="bg-white shadow rounded-lg p-4 flex flex-col gap-2"
                >
                  <p>
                    <span className="font-medium">#</span> {index + 1}
                  </p>
                  <p>
                    <span className="font-medium">الاسم / الشركة: </span>
                    {req.client_name}
                  </p>
                  <p>
                    <span className="font-medium">الجوال: </span>
                    {req.phone}
                  </p>
                  <p>
                    <span className="font-medium">الفرع: </span>
                    {req.branch_name}
                  </p>
                  <p>
                    <span className="font-medium">التاريخ: </span>
                    {new Date(req.created_at).toLocaleDateString()}
                  </p>
                  <p>
                    <span className="font-medium">التاريخ: </span>
                    {req.details}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
