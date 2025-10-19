import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router"; // ✅ fixed router import

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/login");
    } else {
      setUser(JSON.parse(userData));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user)
    return (
      <p className="text-center mt-20 text-gray-800 text-lg animate-pulse">
        Loading your profile...
      </p>
    );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1e3c72] via-[#2a5298] to-[#1e3c72] relative overflow-hidden">
      {/* background blur shapes */}
      <div className="absolute inset-0 flex justify-around items-center opacity-30 blur-3xl">
        <div className="w-72 h-72 bg-blue-400 rounded-full"></div>
        <div className="w-80 h-80 bg-purple-400 rounded-full"></div>
      </div>

      {/* Profile Card */}
      <div className="relative z-10 bg-white/20 backdrop-blur-2xl shadow-2xl rounded-3xl p-10 w-full max-w-lg text-center border border-white/30 transform transition-all hover:scale-[1.02] duration-300">
        <div className="flex flex-col items-center space-y-4">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 w-24 h-24 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
            {user.firstName.charAt(0).toUpperCase()}
          </div>
          <h1 className="text-3xl font-extrabold text-white drop-shadow-md">
            Welcome, {user.firstName} 👋
          </h1>
          <p className="text-gray-200 italic text-sm">
            “Empowering your journey every day!”
          </p>
        </div>

        <div className="mt-8 text-left bg-white/10 p-6 rounded-2xl backdrop-blur-lg shadow-inner border border-white/20">
          <h2 className="text-lg font-semibold text-white mb-4 border-b border-white/30 pb-2">
            Your Profile Details
          </h2>
          <div className="space-y-2 text-gray-100">
            <p>
              <span className="font-medium text-indigo-200">First Name:</span>{" "}
              {user.firstName}
            </p>
            <p>
              <span className="font-medium text-indigo-200">Last Name:</span>{" "}
              {user.lastName}
            </p>
            <p>
              <span className="font-medium text-indigo-200">Email:</span>{" "}
              {user.email}
            </p>
            <p>
              <span className="font-medium text-indigo-200">Contact:</span>{" "}
              {user.contactNumber}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="mt-8 w-full bg-gradient-to-r from-red-500 via-pink-500 to-rose-500 text-white font-semibold py-2.5 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
}
