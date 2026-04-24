import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { User, Lock, LogIn } from "lucide-react";
import { adminLogin } from "../../services/services";

export function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Hardcoded admin credentials (in a real app, this would be handled securely)
  // const ADMIN_USERNAME = 'admin';
  // const ADMIN_PASSWORD = 'admin123';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const loginDetails = {
        username,
        password,
        remember_me: false
      };

      const response = await adminLogin(loginDetails);

      const token = response.data.data.token;

      console.log(response);
      console.log(token);
      localStorage.setItem("adminUser", username);
      localStorage.setItem("adminAuthenticated", "true");
      localStorage.setItem("adminAuthenticatedToken", token);

      //const userResponse = await getAdminProfile(username);
      //localStorage.setItem("adminUser", userResponse.data.data.username);

      navigate("/admin/dashboard");
    } catch (error: any) {
      setError(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-2xl font-poppins font-bold text-brown mb-2">
            Admin Login
          </h1>
          <p className="text-brown/60">Access the temple management system</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-brown font-medium mb-2">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brown/40 w-5 h-5" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-maroon/20 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none"
                placeholder="Enter username"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-brown font-medium mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brown/40 w-5 h-5" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-maroon/20 focus:border-maroon focus:ring-2 focus:ring-maroon/20 outline-none"
                placeholder="Enter password"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-maroon text-white py-3 rounded-xl font-bold hover:bg-maroon/90 transition-colors flex items-center justify-center gap-2"
          >
            <LogIn className="w-5 h-5" />
            Login to Admin Panel
          </button>
        </form>

        {/* <div className="mt-6 text-center text-sm text-brown/60">
          <p>Demo Credentials:</p>
          <p>Username: admin | Password: admin123</p>
        </div> */}
      </motion.div>
    </div>
  );
}
