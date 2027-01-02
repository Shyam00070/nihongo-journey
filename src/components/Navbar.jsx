
import React, { useState } from "react";
import { UserRound, LogOut, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

function Navbar() {
  const navigate = useNavigate();
  const { user, setUser, loading } = useAuth();

  const [logoutLoading, setLogoutLoading] = useState(false);
  const [showLevels, setShowLevels] = useState(false);

  const handleLogout = async () => {
    try {
      setLogoutLoading(true);

    const API = import.meta.env.VITE_API_URL;
    const response = await fetch(`${API}/auth/logout`, {
  method: "POST",
  credentials: "include",
});

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Logout failed");
      }

      setUser(null);
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error.message);
    } finally {
      setLogoutLoading(false);
    }
  };

  const levels = [
    { name: "N5", path: "/n5", emoji: "🌱" },
    { name: "N4", path: "/n4", emoji: "🏔️" },
    { name: "N3", path: "/n3", emoji: "⛩️" },
    { name: "N2", path: "/n2", emoji: "🏯" },
    { name: "N1", path: "/n1", emoji: "🌸" },
  ];

  return (
    <>
      <div
        className="
          flex justify-items-normal items-center
          p-4 bg-[#FFFFFF]
          border-b border-[#E5E0D9]
          sticky top-0 z-50

          max-md:px-4
          max-md:py-3
        "
      >
        <h1
          onClick={() => navigate("/")}
          className="
            text-[#1F1F1F] text-2xl font-bold cursor-pointer

            max-md:text-lg
            max-sm:text-base
          "
        >
          <span className="text-2xl">🌸</span> Nihongo Journey
        </h1>

        <div
          className="
            middle flex gap-4 justify-items-center items-center
            ml-100 text-lg cursor-pointer

            max-lg:ml-auto
            max-lg:mr-8

            max-md:gap-6
            max-md:mr-4
            max-md:text-sm

            max-sm:hidden
          "
        >
          <p
            className="text-[#1F1F1F] hover:font-semibold hover:text-[#FF6B6B]"
            onClick={() => navigate("/")}
          >
            Home
          </p>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowLevels(!showLevels)}
              className="
                flex items-center gap-1
                text-[#1F1F1F]
                hover:font-semibold hover:text-[#FF6B6B]
                cursor-pointer
              "
            >
              Learn
              <ChevronDown size={16} />
            </button>

            {showLevels && (
              <div
                className="
                  absolute top-9 left-0
                  w-40 bg-white
                  border border-[#E8E2DA]
                  rounded-xl shadow-lg
                  p-2 z-50
                "
              >
                {levels.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => {
                      navigate(item.path);
                      setShowLevels(false);
                    }}
                    className="
                      w-full text-left
                      px-3 py-2 rounded-lg
                      text-sm text-[#1F1F1F]
                      hover:bg-[#F8F6F2]
                      cursor-pointer
                    "
                  >
                    {item.emoji} {item.name} Level
                  </button>
                ))}
              </div>
            )}
          </div>

          <p
            className="text-[#1F1F1F] hover:font-semibold hover:text-[#FF6B6B]"
            onClick={() => navigate("/resources")}
          >
            Resources
          </p>

          <p
            className="text-[#1F1F1F] hover:font-semibold hover:text-[#FF6B6B]"
            onClick={() => navigate("/Progress")}
          >
            Progress
          </p>
        </div>

        <div
          className="
            right flex gap-4 justify-items-center items-center
            ml-auto cursor-pointer

            max-md:gap-4
          "
        >
          {!loading && (
            <>
              {user ? (
                <>
                  <div className="flex items-center gap-2">
                    <UserRound
                      size={25}
                      color="#1F1F1F"
                      className="max-md:w-6 max-md:h-6"
                    />

                    <span
                      className="
                        text-[#1F1F1F] text-sm font-semibold
                        max-sm:hidden
                      "
                    >
                      {user.fullName}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={logoutLoading}
                    className="
                      flex items-center gap-2
                      text-[#B83A3A] text-sm font-semibold
                      border border-[#B83A3A]
                      rounded-xl px-3 py-2
                      cursor-pointer
                      hover:bg-[#F5E3E1]
                      transition-colors duration-300
                      disabled:opacity-50
                    "
                  >
                    <LogOut size={17} />
                    {logoutLoading ? "Logging out..." : "Logout"}
                  </button>
                </>
              ) : (
                <>
                  <UserRound
                    size={30}
                    color="#1F1F1F"
                    className="
                      max-md:w-6 max-md:h-6
                      cursor-pointer
                    "
                    onClick={() => navigate("/signup")}
                  />

                  <p
                    className="
                      text-[#1F1F1F] text-xl hover:font-semibold

                      max-md:text-sm
                      max-sm:hidden
                      hover:text-[#FF6B6B]
                      cursor-pointer
                    "
                    onClick={() => navigate("/hiragana")}
                  >
                    Get Started
                  </p>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default Navbar;
