function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">AI</span>
            </div>

            <div>
              <h1 className="text-white text-2xl font-bold">
                Emotion Recognition
              </h1>

              <p className="text-gray-400 text-sm">
                Deep Learning Facial Analysis
              </p>
            </div>
          </div>

          {/* Status Badge */}
          <div className="hidden md:flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></span>

            <span className="text-gray-300 font-medium">System Online</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
