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
import { BG_URL } from "../utils/constants";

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

    if (!result.isValid) {
      setErrorMsg(result.error!);
      return;
    }

    setErrorMsg("");

    // SIGN UP
    if (!isSignInForm) {
      createUserWithEmailAndPassword(auth
        , formData.email,
         formData.password
        )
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

    // SIGN IN
    signInWithEmailAndPassword(auth, formData.email, formData.password)
      .then(() => navigate("/browse"))
      .catch((error) => {
        setErrorMsg(error.code + " - " + error.message);
      });
      
  };

return (
  <div className="relative w-full min-h-screen">

    <div className="fixed inset-0 -z-10">
      <img src={BG_URL} className="w-full h-full object-cover" alt="bg" />
      <div className="relative inset-0 bg-black/60"></div>
    </div>

    <Header />

    <div className="flex justify-center items-center min-h-screen px-4">
      <form className="bg-black/80 px-14 py-12 rounded-lg w-full max-w-md text-white flex flex-col justify-center items-center" 
      onClick={handleSubmit}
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
            className="w-full p-4 mb-5 bg-neutral-700 rounded 
                       border border-black/40 
                       outline-none"
          />
        )}

        <input
          type="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          className="w-full p-4 mb-5 bg-neutral-700 rounded-2xl
                     border border-black/40 
                     outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
          className="w-full p-4 mb-6 bg-neutral-700 rounded-2xl
                     border border-black/40 
                     outline-none"
        />

        {errorMsg && <p className="text-red-500 mb-4">{errorMsg}</p>}

        <button
          type="button"
          onClick={handleButtonClick}
          className="w-28 h-10 bg-red-600  text-lg tracking-wide hover:bg-red-700 transition rounded-lg"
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


// import { useState } from "react";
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

// // ⭐ Animated background + title
// import ShootingStarsBackground from "../animatedBg/ShootingStarsBackground";
// import AnimatedTitle from "../animatedBg/AnimatedTitle";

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

//   const handleSubmit = (e: React.FormEvent) => e.preventDefault();

//   const handleButtonClick = () => {
//     const result = ValidationFn(formData.email, formData.password);

//     if (!result.isValid) {
//       setErrorMsg(result.error!);
//       return;
//     }

//     setErrorMsg("");

//     // SIGNUP
//     if (!isSignInForm) {
//       createUserWithEmailAndPassword(auth, formData.email, formData.password)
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

//     // SIGNIN
//     signInWithEmailAndPassword(auth, formData.email, formData.password)
//       .then(() => navigate("/browse"))
//       .catch((error) => {
//         setErrorMsg(error.code + " - " + error.message);
//       });
//   };

//   return (
//     <div className="relative min-h-screen flex flex-col items-center justify-center text-white overflow-hidden">
//       {/* ⭐ Fullscreen animated background */}
//       <ShootingStarsBackground  
//          starCount={400}
//         shootingChance={0.05}
//         maxShooting={4}
//       />

//       {/* 🔥 Logo */}
//       <div className="relative z-10 mt-8 mb-6">
//         <AnimatedTitle />
//       </div>

//       {/* 🔥 Center Card */}
//       <div className="relative z-10 w-full flex justify-center items-center flex-1 pb-5 px-4">
//         <form
//           onSubmit={handleSubmit}
//           className="
//             w-full 
//             max-w-md
//             min-h-[340px]
//             px-10 py-10
//             rounded-3xl
//             bg-black/70 
//             backdrop-blur-xl
//             border border-red-600/40
//             shadow-[0_0_45px_rgba(255,0,0,0.50)]
//             flex flex-col
//           "
//         >
//           <h1 className="text-2xl font-bold mb-6 text-center">
//             {isSignInForm ? "Sign In" : "Sign Up"}
//           </h1>

//           <div className="flex-1 flex flex-col gap-4">
//             {!isSignInForm && (
//               <input
//                 type="text"
//                 placeholder="Full Name"
//                 value={formData.name}
//                 onChange={(e) =>
//                   setFormData({ ...formData, name: e.target.value })
//                 }
//                 className="
//                   w-full px-4 py-3
//                   bg-black/40 text-white
//                   border border-red-600/40 
//                   rounded-xl outline-none
//                   focus:border-red-500 focus:ring-2 focus:ring-red-600/40
//                 "
//               />
//             )}

//             <input
//               type="email"
//               placeholder="Email Address"
//               value={formData.email}
//               onChange={(e) =>
//                 setFormData({ ...formData, email: e.target.value })
//               }
//               className="
//                 w-full px-4 py-3
//                 bg-black/40 text-white
//                 border border-red-600/40 
//                 rounded-xl outline-none
//                 focus:border-red-500 focus:ring-2 focus:ring-red-600/40
//               "
//             />

//             <input
//               type="password"
//               placeholder="Password"
//               value={formData.password}
//               onChange={(e) =>
//                 setFormData({ ...formData, password: e.target.value })
//               }
//               className="
//                 w-full px-4 py-3
//                 bg-black/40 text-white
//                 border border-red-600/40 
//                 rounded-xl outline-none
//                 focus:border-red-500 focus:ring-2 focus:ring-red-600/40
//               "
//             />

//             {errorMsg && (
//               <p className="text-red-400 text-sm text-center">{errorMsg}</p>
//             )}
//           </div>

//           <button
//             type="button"
//             onClick={handleButtonClick}
//             className="
//               mt-5 h-10
//               w-full py-2 text-lg font-bold
//               bg-red-600 rounded-xl
//               hover:bg-red-700
//               shadow-[0_0_30px_rgba(255,0,0,0.6)]
//               transition
//             "
//           >
//             {isSignInForm ? "Sign In" : "Sign Up"}
//           </button>

//           <p
//             onClick={() => setIsSignInForm(!isSignInForm)}
//             className="mt-6 text-gray-300 text-center cursor-pointer hover:underline text-sm"
//           >
//             {isSignInForm
//               ? "New to Netflix? Sign Up now"
//               : "Already have an account? Sign In"}
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Login;
