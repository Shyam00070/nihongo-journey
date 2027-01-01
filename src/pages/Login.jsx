
import React, { useState } from "react";
import Google from "../assets/google.png";
import SakuraParticles from "../components/SakuraParticles";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase";

function Login() {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  // Shared function to retrieve the backend user
  const fetchAuthenticatedUser = async () => {
    const userResponse = await fetch(
      "http://localhost:5000/api/auth/me",
      {
        method: "GET",
        credentials: "include",
      }
    );

    const userData = await userResponse.json();

    if (!userResponse.ok) {
      throw new Error(
        userData.message || "Could not retrieve user"
      );
    }

    setUser(userData.user);
    navigate("/");
  };

  // Email and password login
  const handleLogin = async (e) => {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      await fetchAuthenticatedUser();

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Google login using Firebase
  const handleGoogleLogin = async () => {
    setMessage("");
    setLoading(true);

    try {
      // Open Google account selection
      const result = await signInWithPopup(
        auth,
        googleProvider
      );

      // Get Firebase ID token
      const idToken = await result.user.getIdToken();

      // Send token to Express backend
      const response = await fetch(
        "http://localhost:5000/api/auth/google",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ idToken }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Google login failed"
        );
      }

      // Update global authentication state
      await fetchAuthenticatedUser();

    } catch (error) {
      console.error("Google login error:", error);

      if (error.code === "auth/popup-closed-by-user") {
        setMessage("Google login was cancelled.");
      } else {
        setMessage(
          error.message || "Google login failed."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="min-h-screen max-w-screen bg-[#FFFFFF] flex justify-center items-center">
        <SakuraParticles />

        <div className="bg-[#FFFFFF] w-lg mb-15 p-8 rounded-2xl shadow-lg border border-[#E8E2DA]">

          <div className="p-4 flex flex-col items-center justify-center">
            <h1 className="text-[#292524] text-2xl font-bold font-serif">
              <span className="text-3xl">🌸</span>Nihongo Journey
            </h1>

            <h1 className="text-[#756D68] text-xs mt-2">
              Continue your japanese learning journey
            </h1>
          </div>

          <form onSubmit={handleLogin}>
            <div className="flex flex-col gap-2">

              <label htmlFor="email" className="text-[#756D68] text-sm mt-4">
                Email
              </label>

              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="border border-[#E8E2DA] rounded-md p-2 mt-2 focus:outline-none focus:ring-2 focus:ring-[#B83A3A]"
                placeholder="💌 Email address"
              />

              <label htmlFor="password" className="text-[#756D68] text-sm mt-4">
                Password
              </label>

              <input
                type="password"
                id="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="border border-[#E8E2DA] rounded-md p-2 mt-2 focus:outline-none focus:ring-2 focus:ring-[#B83A3A]"
                placeholder="🔒 Password"
              />

            </div>

            <div className="flex flex-col justify-center items-end mt-4">
              <h1 className="text-[#B83A3A] hover:underline text-sm cursor-pointer">
                Forgot password?
              </h1>
            </div>

            <div className="flex flex-col justify-center items-center mt-4">

              <button
                type="submit"
                disabled={loading}
                className="w-full cursor-pointer bg-[#B83A3A] text-[#F3D9D7] px-4 py-2 rounded-xl hover:bg-[#F3D9D7] hover:text-[#B83A3A] border border-[#B83A3A] transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Logging in..." : "Log In"}
              </button>

              {message && (
                <p className="text-center text-sm mt-3 text-[#B83A3A]">
                  {message}
                </p>
              )}

              <hr className="mt-6 h-4 w-full border-[#E8E2DA]" />

              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full flex items-center justify-center font-semibold gap-4 cursor-pointer bg-[#FFFFFF] text-[#D96870] px-4 py-2 rounded-xl hover:bg-[#F5E3E1] hover:border-[#D96870] hover:text-[#B52B32] border border-[#B83A3A] transition-colors duration-300 mt-4 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <img
                  src={Google}
                  alt="Google"
                  className="inline-block w-5 h-5 mr-2"
                />

                {loading ? "Please wait..." : "Continue With Google"}
              </button>

              <div className="flex justify-center items-center gap-3 mt-4">
                <h1 className="text-[#756D68] text-sm">
                  Don't have an account?
                </h1>

                <button
                  type="button"
                  className="text-[#B83A3A] hover:underline text-sm cursor-pointer"
                  onClick={() => navigate("/signup")}
                >
                  Create an account
                </button>
              </div>

            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;
