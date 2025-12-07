// Login.tsx
import { useState } from "react";
import Header from "./Header";
import { ValidationFn } from "../utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/firebase";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { RootState } from "../utils/appStore";
import { login } from "../utils/userSlice";

function Login() {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store: RootState) => store.user);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleButtonClick = () => {
    const result = ValidationFn(formData.email, formData.password);

    // Validation failed
    if (!result.isValid) {
      setErrorMsg(result.error!);
      return;
    }

    setErrorMsg("");

    // -------------------------- SIGN UP -------------------------- //
    if (!isSignInForm) {
      createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      )
        .then((cred) => {
          const user = cred.user;

          // IMPORTANT STEP: return updateProfile
          return updateProfile(user, {
            displayName: formData.name,
          });
        })
        .then(() => {
          // Now currentUser is guaranteed to exist
          const { uid, email, displayName } = auth.currentUser!;

          dispatch(
            login({
              uid : uid,
              email: email,
              name: displayName,
            })
          );

          navigate("/browse");
        })
        .catch((error) => {
          setErrorMsg(error.code + " - " + error.message);
        });

      return;
    }

    // -------------------------- SIGN IN -------------------------- //
    signInWithEmailAndPassword(auth, formData.email, formData.password)
      .then(() => {
        navigate("/browse");
      })
      .catch((error) => {
        setErrorMsg(error.code + " - " + error.message);
      });
  };

  const toggleSigninForm = () => {
    setIsSignInForm(!isSignInForm);
  };

  return (
    <div className="absolute h-full w-full">
      <Header />

      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover"
          src="https://assets.nflxext.com/ffe/siteui/vlv3/4ffe3d37-1fc1-4d93-b61a-1fa58c11ccff/web/IN-en-20251124-TRIFECTA-perspective_9f00d07d-f08e-494f-8907-92371138c534_small.jpg"
          alt="background-logo"
        />
      </div>

      {/* Login Box */}
      <form
        onSubmit={handleSubmit}
        className="w-3/12 relative p-12 bg-black/70 mt-36 mx-auto
        right-0 left-0 text-white rounded-2xl"
      >
        <h1 className="font-bold text-3xl py-4">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h1>

        {/* Name Field (Only for SignUp) */}
        {!isSignInForm && (
          <input
            type="text"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            placeholder="Full Name"
            className="p-4 my-4 w-full bg-gray-900 outline-none"
          />
        )}

        {/* Email */}
        <input
          type="email"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          placeholder="Email Address"
          className="p-4 my-4 w-full bg-gray-900 outline-none"
        />

        {/* Password */}
        <input
          type="password"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
          placeholder="Password"
          className="p-4 my-4 w-full bg-gray-900 outline-none"
        />

        {/* Error Msg */}
        {errorMsg && <p className="text-red-500 mt-2">{errorMsg}</p>}

        {/* Submit */}
        <button
          type="button"
          onClick={handleButtonClick}
          className="p-4 my-4 bg-red-700 w-full cursor-pointer"
        >
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>

        {/* Toggle */}
        <p className="py-4 cursor-pointer" onClick={toggleSigninForm}>
          {isSignInForm
            ? "New to Netflix? Sign Up now"
            : "Already registered? Sign In Now"}
        </p>
      </form>
    </div>
  );
}

export default Login;
