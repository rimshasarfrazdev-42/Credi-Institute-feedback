import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { routePaths } from "../../constants/paths";
import { Eye, EyeOff } from "lucide-react";
import PrivacyPolicyModal from "../Modals/LegalAndConsentManagement/PrivacyPolicyModal";
import TermsAndConditionsModal from "../Modals/LegalAndConsentManagement/TermsAndConditionsModal";

const WELCOME_KEY = "credisync_welcome_seen";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const hasSeenWelcome = localStorage.getItem(WELCOME_KEY) === "true";
    if (hasSeenWelcome) navigate("/dashboard");
    else navigate("/welcome");
  };

  const viewPasswordHandler = () => setShowPassword((prev) => !prev);

  return (
    <>
      <div className="flex h-screen gap-6 bg-white lg:p-2">
        {/* Left Side */}
        <div className="hidden w-1/2 border rounded-2xl lg:flex">
          <img
            src="/doctors-img.svg"
            alt="Medical professionals"
            className="object-cover w-full h-full rounded-2xl"
          />
        </div>

        {/* Right Side */}
        <div className="flex items-center justify-center w-full px-4 shadow-sm lg:border lg:w-1/2 rounded-2xl">
          <div className="w-full bg-white">
            <h1 className="text-[22px] sm:text-[28px] font-semibold text-center text-slate-900">
              Login
            </h1>
            <p className="mt-1 text-[14px] sm:text-[16px] font-medium text-center text-slate-800 mb-6">
              Sign in to continue your credentialing journey.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div>
                <label className="block mb-1 text-[14px] sm:text-[16px] font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@hospital.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full p-2.5 border rounded-md"
                />
              </div>

              {/* Password */}
              <div className="relative">
                <label className="block mb-1 text-[14px] sm:text-[16px] font-medium text-gray-700">
                  Password
                </label>

                <button
                  type="button"
                  onClick={viewPasswordHandler}
                  className="absolute text-gray-500 top-11 right-4 hover:text-gray-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                </button>

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full p-2.5 border rounded-md"
                />

                {/* Remember + Forgot */}
                <div className="flex items-center justify-between mt-2">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 border border-gray-400 rounded-sm accent-primary focus:ring-0"
                    />
                    <span className="text-sm select-none text-secondary">Remember me</span>
                  </label>

                  <Link to={routePaths.ResetPassword} className="text-primary text-[14px] sm:text-[16px]">
                    Forgot Password?
                  </Link>
                </div>

                {/* Terms line */}
                <div className="mt-2 text-xs leading-snug sm:text-sm text-slate-600">
                  Read{" "}
                  <button
                    type="button"
                    className="text-[#1f4fbf] underline underline-offset-[2px]"
                    onClick={() => setShowTerms(true)}
                  >
                    Terms &amp; Conditions
                  </button>{" "}
                  and{" "}
                  <button
                    type="button"
                    className="text-[#1f4fbf] underline underline-offset-[2px]"
                    onClick={() => setShowPrivacy(true)}
                  >
                    Privacy Policy
                  </button>
                  .
                </div>
              </div>

              <button type="submit" className="w-full py-2.5 font-semibold text-white bg-primary rounded-md">
                Log In
              </button>

              <p className="mt-3 text-[14px] sm:text-[16px] text-center">
                Don't have an account?{" "}
                <Link to={routePaths.register} className="font-medium text-primary">
                  Sign Up
                </Link>
              </p>

              
            </form>
          </div>
        </div>
      </div>

      {/* ✅ Render modals ONLY when needed */}
      {showTerms && (
        <TermsAndConditionsModal
          open={showTerms}
          onClose={() => setShowTerms(false)}
        />
      )}

      {showPrivacy && (
        <PrivacyPolicyModal
          open={showPrivacy}
          onClose={() => setShowPrivacy(false)}
        />
      )}
    </>
  );
};

export default Login;
