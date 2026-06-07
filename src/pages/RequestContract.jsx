import React, { useState } from "react";
import { Header } from "../components/Header";
import supabase from "../lib/supabaseClient"; 

export default function RequestContractForm() {
  const [formData, setFormData] = useState({
    nameOrCompany: "",
    phone: "",
    branch_id: "",
    branch_name: "",
    notes: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const branches = [
    { id: "c38b8358-28f7-4cc8-9070-ab31bc8a654f", name: "سكاكا" },
    { id: "160ec140-305a-47ca-b3cd-dd629e1493e2", name: "القريات" },
    { id: "1c12427e-f95a-4172-9837-5d8fe1a4e628", name: "دومة الجندل" },
    { id: "c68891d0-6559-4d96-b51e-e15c62caaed9", name: "طبرجل" },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "branch") {
      const selected = branches.find((b) => b.id === value);
      setFormData({
        ...formData,
        branch_id: selected?.id || "",
        branch_name: selected?.name || "",
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const validateSaudiPhone = (phone) => {
    // رقم سعودي يبدأ بـ 05 ومكون من 10 أرقام
    return /^05\d{8}$/.test(phone);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // if (!validateSaudiPhone(formData.phone)) {
    //   setError("الرجاء إدخال رقم جوال سعودي صحيح.");
    //   return;
    // }

    if (!formData.branch_id) {
      setError("الرجاء اختيار أقرب فرع.");
      return;
    }

    setLoading(true);
    try {
      const { error: insertError } = await supabase
        .from("contracts_requests")
        .insert([
          {
            client_name: formData.nameOrCompany,
            phone: formData.phone,
            details: formData.notes,
            branch_id: formData.branch_id,
            branch_name: formData.branch_name,
          },
        ]);

      if (insertError) throw insertError;

      setSuccess("تم إرسال طلبك بنجاح، سنتواصل معك قريبًا.");
      setFormData({
        nameOrCompany: "",
        phone: "",
        branch_id: "",
        branch_name: "",
        notes: "",
      });
    } catch (err) {
      setError("فشل إرسال الطلب، حاول مرة أخرى.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] relative bg-gradient-to-br from-gray-50 to-white">
      <Header title={"طلب عقد جديد"} />

      <div className="pt-20 md:pt-2 flex items-center justify-center">
        <div className="w-full max-w-lg rounded-2xl p-6">
          {error && (
            <div className="mb-3 text-sm text-red-700 bg-red-50 p-3 rounded">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-3 text-sm text-green-800 bg-green-50 p-3 rounded">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="text-sm text-gray-700">الاسم / اسم الشركة</span>
              <input
                type="text"
                name="nameOrCompany"
                value={formData.nameOrCompany}
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-md border border-green-400 shadow-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="أدخل الاسم"
              />
            </label>

            <label className="block">
              <span className="text-sm text-gray-700">رقم الجوال</span>
              <input
                dir="rtl"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-md border border-green-400 shadow-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="05xxxxxxxx"
              />
            </label>

            <label className="block">
              <span className="text-sm text-gray-700">أقرب فرع</span>
              <select
                name="branch"
                value={formData.branch_id}
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-md border border-green-400 shadow-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">اختر الفرع</option>
                {branches.map((branch) => (
                  <option key={branch.id} value={branch.id}>
                    {branch.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-sm text-gray-700">تفاصيل أو ملاحظات</span>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                rows={4}
                className="mt-1 block w-full rounded-md border border-green-400 shadow-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="اكتب أي تفاصيل إضافية هنا"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 bg-green-600 text-white font-medium hover:bg-green-700 disabled:opacity-60"
            >
              {loading ? "جاري الإرسال..." : "إرسال الطلب"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
