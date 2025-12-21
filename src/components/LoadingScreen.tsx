import { PropagateLoader } from "react-spinners";

function FullPageLoader() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black">
      <PropagateLoader color="#e50914" size={18} />
    </div>
  );
}

export default FullPageLoader;
