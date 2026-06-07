import React, { useState } from "react";
import supabase from "../lib/supabaseClient";
import { useProfile } from "../context/ProfileContext";
import { Loader2 } from "lucide-react";
import { Header } from "../components/Header";

export const AddUsers = () => {
  const { profile } = useProfile();

  const branches = [
    { id: "c38b8358-28f7-4cc8-9070-ab31bc8a654f", name: "سكاكا" },
    { id: "160ec140-305a-47ca-b3cd-dd629e1493e2", name: "القريات" },
    { id: "1c12427e-f95a-4172-9837-5d8fe1a4e628", name: "دومة الجندل" },
    { id: "c68891d0-6559-4d96-b51e-e15c62caaed9", name: "طبرجل" },
  ];

  const roles = [
    "client",
    "admin",
    "collector",
    "accountant",
    "super_admin",
    "super_accountant",
  ];

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    role: "client",
    branch_id: "",
    address: "",
    contract_start: "",
    contract_end: "",
    contract_cost: "",
    amount_remaining: "",
    number_months: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // 🔥 إرسال النموذج
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      // إنشاء المستخدم في Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: "12345678", // كلمة مرور ثابتة
      });
      if (authError) throw authError;

      const userId = authData.user?.id;
      if (!userId) throw new Error("فشل إنشاء المستخدم.");

      // إدخال البيانات في profiles
      const { error: insertError } = await supabase.from("profiles").insert([
        {
          user_id: userId,
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          role: profile?.role === "super_admin" ? formData.role : "client",
          branch_id:
            profile?.role === "super_admin"
              ? formData.branch_id
              : profile?.branch_id,
          address: formData.role === "client" ? formData.address || null : null,
          contract_start:
            formData.role === "client" ? formData.contract_start || null : null,
          contract_end:
            formData.role === "client" ? formData.contract_end || null : null,
          contract_cost:
            formData.role === "client"
              ? Number(formData.contract_cost) || 0
              : 0,
          amount_remaining:
            formData.role === "client"
              ? Number(formData.amount_remaining) || 0
              : 0,
          number_months:
            formData.role === "client"
              ? Number(formData.number_months) || 0
              : 0,
        },
      ]);
      if (insertError) throw insertError;

      setSuccess(
        "✅ تم إضافة المستخدم بنجاح (كلمة المرور الافتراضية: 12345678)"
      );
      setFormData({
        name: "",
        phone: "",
        email: "",
        role: "client",
        branch_id: "",
        address: "",
        contract_start: "",
        contract_end: "",
        contract_cost: "",
        amount_remaining: "",
        number_months: "",
      });
    } catch (err) {
      console.error(err);
      if (err.message.includes("User already registered")) {
        setError("هذا البريد الإلكتروني مسجل بالفعل.");
      } else {
        setError(err.message || "حدث خطأ أثناء الإضافة.");
      }
    } finally {
      setLoading(false);
    }
  };

  const canChooseRole = profile?.role === "super_admin";

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title={"إضافة مستخدم جديد"} />
      <div className="max-w-7xl mx-auto px-4 pt-20 md:pt-4">
        <form onSubmit={handleSubmit} className="space-y-4" dir="rtl">
          <div className="grid md:grid-cols-2 gap-4">
            {/* الاسم */}
            <div>
              <label className="block mb-1 text-sm text-gray-700">الاسم</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              />
            </div>

            {/* الهاتف */}
            <div>
              <label className="block mb-1 text-sm text-gray-700">الهاتف</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              />
            </div>

            {/* البريد الإلكتروني */}
            <div className="md:col-span-2">
              <label className="block mb-1 text-sm text-gray-700">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              />
            </div>

            {/* الدور (للسوبر فقط) */}
            {canChooseRole && (
              <div>
                <label className="block mb-1 text-sm text-gray-700">
                  الدور
                </label>
                <select
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({ ...formData, role: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                >
                  {roles.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* الفرع */}
            {profile?.role === "super_admin" ? (
              <div>
                <label className="block mb-1 text-sm text-gray-700">
                  الفرع
                </label>
                <select
                  value={formData.branch_id}
                  onChange={(e) =>
                    setFormData({ ...formData, branch_id: e.target.value })
                  }
                  required
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                >
                  <option value="">اختر الفرع</option>
                  {branches.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="bg-gray-100 p-2 rounded border text-gray-600 text-sm">
                الفرع: {profile?.branch_name || "—"}
              </div>
            )}

            {/* 👇 فقط لو العميل */}
            {formData.role === "client" && (
              <>
                {/* العنوان */}
                <div className="md:col-span-2">
                  <label className="block mb-1 text-sm text-gray-700">
                    العنوان
                  </label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-sm text-gray-700">
                    بداية العقد
                  </label>
                  <input
                    type="date"
                    value={formData.contract_start}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contract_start: e.target.value,
                      })
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-sm text-gray-700">
                    نهاية العقد
                  </label>
                  <input
                    type="date"
                    value={formData.contract_end}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contract_end: e.target.value,
                      })
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-sm text-gray-700">
                    تكلفة العقد
                  </label>
                  <input
                    type="number"
                    value={formData.contract_cost}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contract_cost: e.target.value,
                      })
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-sm text-gray-700">
                    المبلغ المتبقي
                  </label>
                  <input
                    type="number"
                    value={formData.amount_remaining}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        amount_remaining: e.target.value,
                      })
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-sm text-gray-700">
                    عدد الأشهر
                  </label>
                  <input
                    type="number"
                    value={formData.number_months}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        number_months: e.target.value,
                      })
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
              </>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition flex justify-center items-center"
          >
            {loading ? (
              <Loader2 className="animate-spin mr-2" />
            ) : (
              "إضافة المستخدم"
            )}
          </button>

          {error && <p className="text-red-600 text-center">{error}</p>}
          {success && <p className="text-green-600 text-center">{success}</p>}
        </form>
      </div>
    </div>
  );
};



// 