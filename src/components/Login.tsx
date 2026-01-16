import { useState } from "react";
import Header from "./Header";
import { ValidationFn } from "../utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/firebase";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../utils/userSlice";
import { BG_URL } from "../utils/constants";
import { PropagateLoader } from "react-spinners";

function Login() {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // ✅ Separate toggles
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleButtonClick = async () => {
    const result = ValidationFn(formData.email, formData.password);

    if (!result.isValid) {
      setErrorMsg(result.error!);
      return;
    }

    if (!isSignInForm && formData.password !== formData.confirmPassword) {
      setErrorMsg("Passwords do not match");
      return;
    }

    setErrorMsg("");
    setIsLoading(true);

    try {
      if (!isSignInForm) {
        const cred = await createUserWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );

        await updateProfile(cred.user, {
          displayName: formData.name,
        });

        const { uid, email, displayName } = auth.currentUser!;
        dispatch(login({ uid, email, name: displayName }));
        navigate("/browse");
        return;
      }

      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      navigate("/browse");
    } catch (error: any) {
      setErrorMsg(error.code + " - " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Loader */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <PropagateLoader color="#e50914" size={18} />
        </div>
      )}

      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <img src={BG_URL} className="w-full h-full object-cover scale-105" />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <Header />

      {/* Form Wrapper */}
      <div className="flex justify-center items-center min-h-screen px-4 py-10">
        <div
          className="
            w-full max-w-md
            bg-black/70
            backdrop-blur-xl
            rounded-2xl
            p-8 sm:p-10
            text-white
            shadow-[0_0_80px_rgba(0,0,0,0.8)]
            animate-[fadeInUp_0.6s_ease-out]
          "
        >
          <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-center">
            {isSignInForm ? "Welcome Back" : "Create Account"}
          </h1>

          {/* Name */}
          {!isSignInForm && (
            <input
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="input-box"
            />
          )}

          {/* Email */}
          <input
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="input-box"
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              className="input-box pr-20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="
                absolute right-3 top-1/2 -translate-y-1/2
                text-sm text-gray-400 hover:text-white transition
              "
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {/* Confirm Password */}
          {!isSignInForm && (
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    confirmPassword: e.target.value,
                  })
                }
                className="input-box pr-20"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((s) => !s)}
                className="
                  absolute right-3 top-1/2 -translate-y-1/2
                  text-sm text-gray-400 hover:text-white transition
                "
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
          )}

          {/* Error */}
          {errorMsg && (
            <p className="text-red-500 mt-3 text-sm text-center animate-pulse">
              {errorMsg}
            </p>
          )}

          {/* Button */}
          <button
            type="button"
            onClick={handleButtonClick}
            disabled={isLoading}
            className="
              w-full h-12 mt-6
              bg-red-600
              hover:bg-red-700
              active:scale-[0.98]
              transition-all
              rounded-lg
              font-semibold
              text-lg
              shadow-lg
              disabled:opacity-50
            "
          >
            {isSignInForm ? "Sign In" : "Sign Up"}
          </button>

          {/* Switch */}
          <p
            onClick={() => setIsSignInForm(!isSignInForm)}
            className="
              mt-8
              text-gray-300
              cursor-pointer
              hover:text-white
              transition
              text-center
            "
          >
            {isSignInForm
              ? "New to Netflix? Sign Up now"
              : "Already have an account? Sign In"}
          </p>
        </div>
      </div>

      {/* Animations + Input Styles */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .input-box {
          width: 100%;
          padding: 14px 16px;
          margin-top: 14px;
          background: #1f1f1f;
          border-radius: 10px;
          outline: none;
          border: 1px solid #333;
          color: white;
          transition: all 0.2s;
        }
        .input-box:focus {
          border-color: #e50914;
          box-shadow: 0 0 0 2px rgba(229,9,20,0.3);
        }
      `}</style>
    </div>
  );
}

export default Login;
