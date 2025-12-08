// import { useState } from "react";
// import Header from "./Header";
// import { ValidationFn } from "../utils/validate";
// import {
//   createUserWithEmailAndPassword,
//   signInWithEmailAndPassword,
//   updateProfile,
// } from "firebase/auth";
// import { auth } from "../utils/firebase";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import type { RootState } from "../utils/appStore";
// import { login } from "../utils/userSlice";
// import { BG_URL } from "../utils/constants";

// function Login() {
//   const [isSignInForm, setIsSignInForm] = useState(true);
//   const [errorMsg, setErrorMsg] = useState("");
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//     name: "",
//   });

//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const user = useSelector((store: RootState) => store.user);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//   };

//   const handleButtonClick = () => {
//     const result = ValidationFn(formData.email, formData.password);

//     if (!result.isValid) {
//       setErrorMsg(result.error!);
//       return;
//     }

//     setErrorMsg("");

//     // SIGN UP
//     if (!isSignInForm) {
//       createUserWithEmailAndPassword(auth
//         , formData.email,
//          formData.password
//         )
//         .then((cred) => {
//           return updateProfile(cred.user, {
//             displayName: formData.name,
//           });
//         })
//         .then(() => {
//           const { uid, email, displayName } = auth.currentUser!;
//           dispatch(
//             login({
//               uid,
//               email,
//               name: displayName,
//             })
//           );
//           navigate("/browse");
//         })
//         .catch((error) => {
//           setErrorMsg(error.code + " - " + error.message);
//         });
//       return;
//     }

//     // SIGN IN
//     signInWithEmailAndPassword(auth, formData.email, formData.password)
//       .then(() => navigate("/browse"))
//       .catch((error) => {
//         setErrorMsg(error.code + " - " + error.message);
//       });
      
//   };

// return (
//   <div className="relative w-full min-h-screen text-white">

//     <div className="fixed inset-0 -z-10">
//       <img src={BG_URL} className="w-full h-full object-cover" alt="bg" />
//       <div className="absolute inset-0 bg-black/60"></div>
//     </div>

//     <Header />

//     <div className="flex justify-center items-center min-h-screen px-4">
//       <form className="bg-black/80 px-14 py-16 rounded-lg w-full max-w-md">

//         <h1 className="text-3xl font-bold mb-10">
//           {isSignInForm ? "Sign In" : "Sign Up"}
//         </h1>

//         {!isSignInForm && (
//           <input
//             type="text"
//             placeholder="Full Name"
//             value={formData.name}
//             onChange={(e) =>
//               setFormData({ ...formData, name: e.target.value })
//             }
//             className="w-full p-4 mb-5 bg-neutral-700 rounded 
//                        border border-black/40 
//                        focus:border-red-500 focus:outline-none"
//           />
//         )}

//         <input
//           type="email"
//           placeholder="Email Address"
//           value={formData.email}
//           onChange={(e) =>
//             setFormData({ ...formData, email: e.target.value })
//           }
//           className="w-full p-4 mb-5 bg-neutral-700 rounded 
//                      border border-black/40 
//                      focus:border-red-500 focus:outline-none"
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={formData.password}
//           onChange={(e) =>
//             setFormData({ ...formData, password: e.target.value })
//           }
//           className="w-full p-4 mb-6 bg-neutral-700 rounded 
//                      border border-black/40 
//                      focus:border-red-500 focus:outline-none"
//         />

//         {errorMsg && <p className="text-red-500 mb-4">{errorMsg}</p>}

//         <button
//           type="button"
//           onClick={handleButtonClick}
//           className="w-full py-4 bg-red-600 rounded text-lg tracking-wide hover:bg-red-700 transition"
//         >
//           {isSignInForm ? "Sign In" : "Sign Up"}
//         </button>

//         <p
//           onClick={() => setIsSignInForm(!isSignInForm)}
//           className="mt-8 text-gray-300 text-center cursor-pointer hover:underline"
//         >
//           {isSignInForm
//             ? "New to Netflix? Sign Up now"
//             : "Already have an account? Sign In"}
//         </p>
//       </form>
//     </div>
//   </div>
// );

// }

// export default Login; 




import { useState } from "react";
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

// ⭐ IMPORT YOUR ANIMATED BACKGROUND + TITLE
import ShootingStarsBackground from "../animatedBg/ShootingStarsBackground";
import AnimatedTitle from "../animatedBg/AnimatedTitle";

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

  const handleSubmit = (e: React.FormEvent) => e.preventDefault();

  const handleButtonClick = () => {
    const result = ValidationFn(formData.email, formData.password);

    if (!result.isValid) {
      setErrorMsg(result.error!);
      return;
    }

    setErrorMsg("");

    // SIGNUP
    if (!isSignInForm) {
      createUserWithEmailAndPassword(auth, formData.email, formData.password)
        .then((cred) => {
          return updateProfile(cred.user, {
            displayName: formData.name,
          });
        })
        .then(() => {
          const { uid, email, displayName } = auth.currentUser!;
          dispatch(
            login({
              uid,
              email,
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

    // SIGNIN
    signInWithEmailAndPassword(auth, formData.email, formData.password)
      .then(() => navigate("/browse"))
      .catch((error) => {
        setErrorMsg(error.code + " - " + error.message);
      });
  };

  return (
    <div className="relative w-full min-h-screen text-white overflow-hidden">

      {/* ⭐ FULL SCREEN BACKGROUND */}
      <ShootingStarsBackground />

      {/* 🔥 Animated Logo Title */}
      <AnimatedTitle />

      {/* CENTER CARD */}
      <div className="flex justify-center items-center min-h-screen px-4">

        <form
          onSubmit={handleSubmit}
          className="
            relative z-20
            px-10 py-12 w-full max-w-md
            rounded-2xl
            bg-black/60 backdrop-blur-xl
            border border-red-600/20
            shadow-[0_0_40px_rgba(255,0,0,0.35)]
          "
        >
          <h1 className="text-3xl font-bold mb-8">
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
              className="
                w-full p-4 mb-5 
                bg-black/40 text-white
                border border-red-600/30 
                rounded-xl
                focus:border-red-500 focus:ring-2 focus:ring-red-600/40
                transition
              "
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="
              w-full p-4 mb-5
              bg-black/40 text-white
              border border-red-600/30 
              rounded-xl
              focus:border-red-500 focus:ring-2 focus:ring-red-600/40
              transition
            "
          />

          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            className="
              w-full p-4 mb-6
              bg-black/40 text-white
              border border-red-600/30 
              rounded-xl
              focus:border-red-500 focus:ring-2 focus:ring-red-600/40
              transition
            "
          />

          {errorMsg && <p className="text-red-400 mb-4">{errorMsg}</p>}

          <button
            type="button"
            onClick={handleButtonClick}
            className="
              w-full py-4 text-lg font-semibold
              bg-red-600 rounded-xl 
              hover:bg-red-700
              shadow-[0_0_25px_rgba(255,0,0,0.6)]
              transition
            "
          >
            {isSignInForm ? "Sign In" : "Sign Up"}
          </button>

          <p
            onClick={() => setIsSignInForm(!isSignInForm)}
            className="mt-8 text-gray-300 text-center cursor-pointer hover:underline"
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
