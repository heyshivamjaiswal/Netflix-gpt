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

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => e.preventDefault();

  const handleButtonClick = async () => {
    const result = ValidationFn(formData.email, formData.password);

    if (!result.isValid) {
      setErrorMsg(result.error!);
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
        dispatch(
          login({
            uid,
            email,
            name: displayName,
          })
        );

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
    <div className="relative w-full min-h-screen">
      {isLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <PropagateLoader color="#e50914" size={18} />
        </div>
      )}
      <div className="fixed inset-0 -z-10">
        <img src={BG_URL} className="w-full h-full object-cover" alt="bg" />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <Header />

      <div className="flex justify-center items-center min-h-screen px-4">
        <form
          className="bg-black/80 px-14 py-12 rounded-lg w-full max-w-md text-white flex flex-col items-center"
          onSubmit={handleSubmit}
        >
          <h1 className="text-3xl font-bold mb-10">
            {isSignInForm ? "Sign In" : "Sign Up"}
          </h1>

          {!isSignInForm && (
            <input
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full p-4 mb-5 bg-neutral-700 rounded outline-none"
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full p-4 mb-5 bg-neutral-700 rounded outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            className="w-full p-4 mb-6 bg-neutral-700 rounded outline-none"
          />

          {errorMsg && <p className="text-red-500 mb-4">{errorMsg}</p>}

          <button
            type="button"
            onClick={handleButtonClick}
            disabled={isLoading}
            className="w-28 h-10 bg-red-600 hover:bg-red-700 transition rounded-lg disabled:opacity-50"
          >
            {isSignInForm ? "Sign In" : "Sign Up"}
          </button>

          <p
            onClick={() => setIsSignInForm(!isSignInForm)}
            className="mt-8 text-gray-300 cursor-pointer hover:underline"
          >
            {isSignInForm
              ? "New to Netflix? Sign Up now"
              : "Already have an account? Sign In"}
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
