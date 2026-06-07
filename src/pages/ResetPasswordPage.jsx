import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import supabase from "../lib/supabaseClient";
import { Header } from "../components/Header";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirm) {
      setError("كلمة المرور وتأكيدها غير متطابقين ❌");
      return;
    }

    setLoading(true);
    const { data, error: updateError } = await supabase.auth.updateUser({
      password: password,
    });
    setLoading(false);

    if (updateError) {
      setError(updateError.message);
    } else {
      setSuccess("تم تغيير كلمة المرور بنجاح ✅");
      setTimeout(() => {
        navigate("/login");
      }, 500);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="إعادة تعيين كلمة المرور" />
      <div className="flex items-center justify-center px-4 py-12">
        <div className="bg-white rounded-xl mt-16 shadow-lg w-full max-w-md p-6">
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

          <form onSubmit={handleResetPassword} className="space-y-4">
            <label className="block">
              <span className="text-sm text-gray-700">كلمة المرور الجديدة</span>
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

            <label className="block">
              <span className="text-sm text-gray-700">تأكيد كلمة المرور</span>
              <input
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
                minLength={6}
                className="mt-1 block w-full rounded-md border border-green-400 shadow-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-300"
                placeholder="••••••••"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg px-4 py-2 bg-green-600 text-white font-medium hover:bg-green-700 disabled:opacity-60"
            >
              {loading ? "جاري التحديث..." : "تحديث كلمة المرور"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
