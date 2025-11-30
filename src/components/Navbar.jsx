import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-lg bg-white/5 border-b border-white/10 shadow-xl">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <Link to={"/"} className="flex items-center gap-3 group">
          <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-500 text-slate-900 font-extrabold flex items-center justify-center shadow-lg shadow-purple-500/30 group-hover:scale-105 transition-transform">
            DF
          </div>
          <span className="text-2xl font-bold gradient-text group-hover:opacity-90 transition-opacity">
            DaFlix
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <Link
            to={"/"}
            className="px-4 py-2 rounded-full text-white/90 hover:bg-white/10 hover:text-white transition-all duration-200 font-medium"
          >
            Home
          </Link>
          <Link
            to={"/favorites"}
            className="px-4 py-2 rounded-full text-white/90 hover:bg-white/10 hover:text-white transition-all duration-200 font-medium"
          >
            Favorites
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
