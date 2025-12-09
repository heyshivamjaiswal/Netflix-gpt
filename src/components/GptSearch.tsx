import GptSearchBar from "./GptSearchBar";
import Header from "./Header";

function GptSearch() {
  return (
    <div className="relative min-h-screen text-white">
      {/* 🔝 Same header as normal pages */}
      <Header />

      {/* ⭐ Centered CineMind title (big) */}
      <div className="relative z-10 pt-24 flex flex-col items-center">
        <h1
          className="
            text-4xl md:text-5xl font-extrabold 
            text-red-600 
            drop-shadow-[0_0_20px_rgba(255,0,0,0.7)]
            mb-6
          "
        >
          CineMind
        </h1>

        {/* 🔍 AI Search Box + Background */}
        <div className="w-full">
          <GptSearchBar />
        </div>
      </div>
    </div>
  );
}

export default GptSearch;
