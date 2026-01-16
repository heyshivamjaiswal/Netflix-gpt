function Loader() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="flex flex-col items-center gap-6">
        {/* Spinner */}
        <div className="w-16 h-16 border-4 border-gray-700 border-t-white rounded-full animate-spin" />

        {/* Text */}
        <p className="text-gray-400 tracking-widest uppercase text-sm">
          Loading...
        </p>
      </div>
    </div>
  );
}

export default Loader;
