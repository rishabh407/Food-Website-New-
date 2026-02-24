import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import { motion } from "framer-motion";
import { ShieldCheck, Mail, Lock } from "lucide-react";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post(
        "/admin/login",
        { email, password },
        { withCredentials: true }
      );
      navigate("/admin/dashboard");
    } catch {
      alert("Invalid admin credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-900 via-black to-neutral-900 relative overflow-hidden">

      {/* Subtle Brand Glow (Foodies Orange) */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-orange-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-red-500/10 rounded-full blur-3xl" />
      </div>

      {/* Login Card */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8"
      >
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white mb-4 shadow-lg">
            <ShieldCheck size={28} />
          </div>
          <h2 className="text-2xl font-bold text-white">
            Foodies Admin Panel
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Restricted system access
          </p>
        </div>

        {/* Email */}
        <div className="relative mb-4">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="email"
            placeholder="Admin Email"
            className="w-full pl-10 pr-4 py-3 rounded-lg bg-black/40 text-white border border-white/20 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30 transition"
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password */}
        <div className="relative mb-6">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="password"
            placeholder="Password"
            className="w-full pl-10 pr-4 py-3 rounded-lg bg-black/40 text-white border border-white/20 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30 transition"
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="w-full py-3 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold tracking-wide shadow-lg hover:from-orange-600 hover:to-red-600 transition disabled:opacity-60"
        >
          {loading ? "Authenticating..." : "Login"}
        </motion.button>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500 mt-6">
          © {new Date().getFullYear()} Foodies · Admin Access Only
        </p>
      </motion.form>
    </div>
  );
};

export default AdminLogin;