import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import supabase from "../lib/supabaseClient"; // 👈 استدعاء Supabase client
import { Header } from "../components/Header";
import { useProfile } from "../context/ProfileContext";

export default function LoginPage() {
  const { setProfile } = useProfile();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  // تسجيل الدخول الحقيقي
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const { data, error: loginError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (loginError) {
      if (loginError.message === "Invalid login credentials") {
        setError("يرجى التأكد من البريد الإلكتروني و كلمة المرور.");
      } else {
        setError(loginError.message);
      }
    } else {
      // جلب البروفايل مباشرة بعد تسجيل الدخول
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", data.user.id) // ← استخدم data.user.id
        .single();

      if (!profileError && profileData) {
        setProfile(profileData); // تحديث الكونتكست مباشرة
      }

      setSuccess("تم تسجيل الدخول بنجاح ✅");

      // تحويل بعد تسجيل الدخول
      setTimeout(() => {
        navigate("/"); // أو "/profile" حسب اللي انت عايزه
      }, 500);
    }
  };

  // استعادة كلمة المرور
  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    // تأكد الأول إن الإيميل موجود
    const { data: exists, error: checkError } = await supabase.rpc(
      "check_user_exists",
      { email_input: resetEmail }
    );

    if (checkError) {
      setError("حصل خطأ أثناء التحقق من البريد.");
      setLoading(false);
      return;
    }

    if (!exists) {
      setError("هذا البريد غير مسجل عندنا ❌");
      setLoading(false);
      return;
    }

    // لو موجود → ابعت رابط الاستعادة
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      resetEmail,
      {
        redirectTo: "https://dalelalmodon.com/reset-password",
      }
    );

    setLoading(false);

    if (resetError) {
      setError(resetError.message);
    } else {
      setSuccess("تم إرسال رابط استعادة كلمة المرور لبريدك الإلكتروني.");
      setShowReset(false);
    }
  };

  return (
    <div className="min-h-[85vh] relative  bg-gradient-to-br from-gray-50 to-white ">
      <Header title={"تسجيل الدخول"}></Header>
      <div className="flex items-center justify-center pt-20 md:pt-2 px-4 ">
        <div className="w-full max-w-md mt-14 ">
          {/* رسالة ترحيب */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 rounded-lg p-4 border bg-green-50 border-green-300"
          >
            <div className="flex flex-col md:flex-row items-center gap-3">
              <div className="flex-1">
                <p className="text-sm text-gray-800">
                  مرحبًا! سجّل الدخول بحسابك أو اطلب عقد جديد إذا لم تكن
                  مسجّلًا.
                </p>
              </div>
              <div className="flex-shrink-0">
                <Link
                  to={"/requestContract"}
                  className="inline-block text-sm font-medium px-3 py-2 rounded-md shadow-sm ring-1 ring-inset ring-gray-200 hover:underline"
                >
                  اطلب عقدك الآن
                </Link>
              </div>
            </div>
          </motion.div>

          <div className="bg-white shadow-lg rounded-2xl p-6">
            <h2 className="text-2xl text-center font-semibold mb-4">
              تسجيل الدخول
            </h2>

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

            {!showReset ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <label className="block">
                  <span className="text-sm text-gray-700">
                    البريد الإلكتروني
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="mt-1 block w-full rounded-md border border-green-400 shadow-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
                    placeholder="example@gmail.com"
                  />
                </label>

                <label className="block">
                  <span className="text-sm text-gray-700">كلمة المرور</span>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className="mt-1 block w-full rounded-md border border-green-400 shadow-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
                    placeholder="••••••••"
                  />
                </label>

                <div className="flex items-center justify-between">
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 bg-green-600 text-white font-medium hover:bg-green-700 disabled:opacity-60"
                  >
                    {loading ? "جاري..." : "دخول"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowReset(true)}
                    className="text-sm hover:underline"
                  >
                    نسيت كلمة المرور؟
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleReset} className="space-y-4">
                <label className="block">
                  <span className="text-sm text-gray-700">
                    البريد الإلكتروني لاستعادة كلمة المرور
                  </span>
                  <input
                    type="email"
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    required
                    className="mt-1 block w-full rounded-md border border-green-400 shadow-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
                    placeholder="example@gmail.com"
                  />
                </label>

                <div className="flex items-center justify-between">
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 bg-green-600 text-white font-medium hover:bg-green-700 disabled:opacity-60"
                  >
                    {loading ? "جاري..." : "إرسال الرابط"}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowReset(false)}
                    className="text-sm hover:underline"
                  >
                    رجوع
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
