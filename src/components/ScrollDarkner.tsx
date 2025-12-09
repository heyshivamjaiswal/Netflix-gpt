// import { useEffect, useState } from "react";

// function ScrollDarkener() {
//   const [opacity, setOpacity] = useState(0);

//   useEffect(() => {
//     const handleScroll = () => {
//       const scrollY = window.scrollY;
//       const newOpacity = Math.min(scrollY / 300, 1); // smooth fade
//       setOpacity(newOpacity);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <div
//       className="fixed inset-0 pointer-events-none z-[15]"
//       style={{
//         backgroundColor: `rgba(0,0,0,${opacity})`,
//         transition: "opacity 0.2s ease-out",
//       }}
//     />
//   );
// }

// export default ScrollDarkener;

// ScrollDarkner.tsx
import { useEffect, useState } from "react";

function ScrollDarkner() {
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const newOpacity = Math.min(scrollY / 300, 1);
      setOpacity(newOpacity);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="
        fixed inset-0
        bg-black
        pointer-events-none
        z-15
        transition-opacity duration-200 ease-out
      "
      style={{ opacity }}
    />
  );
}

export default ScrollDarkner;
