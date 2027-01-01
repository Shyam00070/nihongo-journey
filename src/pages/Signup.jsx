
import React, { useState } from "react";
import { User } from "lucide-react";
import Google from "../assets/google.png";
import SakuraParticles from "../components/SakuraParticles";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase";

function Signup() {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
  };

  // Retrieve authenticated user from backend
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
  };

  // Email and password signup
  const handleSignup = async (e) => {
    e.preventDefault();

    setMessage("");

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/signup",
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
        throw new Error(
          data.message || "Signup failed"
        );
      }

      setMessage("Account created successfully! 🌸");

      setFormData({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      // Redirect to login after successful registration
      setTimeout(() => {
        navigate("/login");
      }, 1200);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Google signup using Firebase
  const handleGoogleSignup = async () => {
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
          data.message || "Google signup failed"
        );
      }

      // Retrieve authenticated user
      await fetchAuthenticatedUser();

      setMessage("Google signup successful! 🌸");

      // Navigate to homepage
      navigate("/");

    } catch (error) {
      console.error("Google signup error:", error);

      if (error.code === "auth/popup-closed-by-user") {
        setMessage("Google signup was cancelled.");
      } else {
        setMessage(
          error.message || "Google signup failed."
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

        <div className="bg-[#FFFFFF] w-lg mb-15 mt-10 p-8 rounded-2xl shadow-lg border border-[#E8E2DA]">

          {/* Heading */}
          <div className="p-4 flex flex-col items-center justify-center">
            <h1 className="text-[#292524] text-2xl font-bold font-serif">
              <span className="text-3xl">🌸</span> Create Your Account
            </h1>

            <h1 className="text-[#756D68] text-xs mt-2">
              Start your japanese learning journey
            </h1>
          </div>

          {/* Signup Form */}
          <form onSubmit={handleSignup}>
            <div className="flex flex-col gap-2">

              {/* Full Name */}
              <label
                htmlFor="fullName"
                className="text-[#756D68] text-sm mt-4"
              >
                Full Name
              </label>

              <input
                type="text"
                id="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="border border-[#E8E2DA] rounded-md p-2 mt-2 focus:outline-none focus:ring-2 focus:ring-[#B83A3A]"
                placeholder="👤 Your Name"
              />

              {/* Email */}
              <label
                htmlFor="email"
                className="text-[#756D68] text-sm mt-4"
              >
                Email
              </label>

              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="✉️ Email address"
                className="border border-[#E8E2DA] rounded-md p-2 mt-2 focus:outline-none focus:ring-2 focus:ring-[#B83A3A]"
              />

              {/* Password */}
              <label
                htmlFor="password"
                className="text-[#756D68] text-sm mt-4"
              >
                Password
              </label>

              <input
                type="password"
                id="password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
                placeholder="🔒 Create a Password"
                className="border border-[#E8E2DA] rounded-md p-2 mt-2 focus:outline-none focus:ring-2 focus:ring-[#B83A3A]"
              />

              {/* Confirm Password */}
              <label
                htmlFor="confirmPassword"
                className="text-[#756D68] text-sm mt-4"
              >
                Confirm Password
              </label>

              <input
                type="password"
                id="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                placeholder="🔒 Confirm your Password"
                className="border border-[#E8E2DA] rounded-md p-2 mt-2 focus:outline-none focus:ring-2 focus:ring-[#B83A3A]"
              />

            </div>

            {/* Signup Button */}
            <div className="flex flex-col justify-center items-center mt-4">

              <button
                type="submit"
                disabled={loading}
                className="w-full cursor-pointer bg-[#B83A3A] text-[#F3D9D7] px-4 py-2 rounded-xl hover:bg-[#F3D9D7] hover:text-[#B83A3A] border border-[#B83A3A] transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading
                  ? "Creating Account..."
                  : "Create Account"}
              </button>

              {/* Message */}
              {message && (
                <p className="text-center text-sm mt-3 text-[#B83A3A]">
                  {message}
                </p>
              )}

              <hr className="mt-6 h-4 w-full border-[#E8E2DA]" />

              {/* Google Signup */}
              <button
                type="button"
                onClick={handleGoogleSignup}
                disabled={loading}
                className="w-full flex items-center justify-center font-semibold gap-4 cursor-pointer bg-[#FFFFFF] text-[#D96870] px-4 py-2 rounded-xl hover:bg-[#F5E3E1] hover:border-[#D96870] hover:text-[#B52B32] border border-[#B83A3A] transition-colors duration-300 mt-4 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <img
                  src={Google}
                  alt="Google"
                  className="inline-block w-5 h-5 mr-2"
                />

                {loading
                  ? "Connecting..."
                  : "Continue With Google"}
              </button>

              {/* Login Link */}
              <div className="flex justify-center items-center gap-3 mt-4">

                <h1 className="text-[#756D68] text-sm">
                  Already have an account?
                </h1>

                <button
                  type="button"
                  className="text-[#B83A3A] hover:underline text-sm cursor-pointer"
                  onClick={() => navigate("/login")}
                >
                  Log In
                </button>

              </div>

            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Signup;
