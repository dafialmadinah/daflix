import React from "react";
import MovieCard from "../components/MovieCard";
import { useState } from "react";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const movies = [
    { id: 1, title: "John Wick", release_date: "2020" },
    { id: 2, title: "Terminator", release_date: "1999" },
    { id: 3, title: "The Matrix", release_date: "1998" },
  ];

  const handeSearch = (e) => {
    e.preventDefault();
    alert(searchQuery);
  };

  return (
    <div className="Home text-white h-full">
      {/* Hero Section */}
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
          Discover Amazing Movies
        </h1>
        <p className="text-white/70 text-lg md:text-xl">
          Find your next favorite movie from our curated collection
        </p>
      </div>
      
      {/* Search Form */}
      <div className="max-w-2xl mx-auto mb-8">
        <form className="relative" onSubmit={handeSearch}>
          <div className="relative">
            <input
              type="text"
              placeholder="Search for movies..."
              className="w-full px-6 py-4 pr-32 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-200"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button 
              type="submit" 
              className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 bg-linear-to-r from-purple-500 to-pink-500 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-200 font-medium text-white shadow-lg"
            >
              🔍 Search
            </button>
          </div>
        </form>
      </div>
      
      {/* Movies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-8">
        {movies.map((movie) => (
          movie.title.toLowerCase().startsWith(searchQuery.toLowerCase()) &&
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
};

export default Home;
