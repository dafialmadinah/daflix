import React from "react";

const MovieCard = ({ movie }) => {
  const onFavoriteClick = () => {
    alert("Added to favorites");
  };

  return (
    <div className="group relative glass-panel overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-white/15">
      <div className="relative aspect-[3/4] overflow-hidden rounded-[18px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950">
        {movie.url ? (
          <img
            src={movie.url}
            alt={movie.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/60 text-sm">
            No Image
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-70 group-hover:opacity-80 transition-opacity" />
        <button
          onClick={onFavoriteClick}
          className="absolute top-4 right-4 px-3 py-1.5 text-sm font-semibold rounded-full bg-white/15 backdrop-blur-md border border-white/20 hover:bg-white/25 transition-all duration-200"
        >
          Save
        </button>
      </div>
      <div className="p-4 space-y-2">
        <h3 className="text-lg font-semibold leading-tight">{movie.title}</h3>
        <p className="text-white/60 text-sm flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-purple-400" />
          {movie.release_date}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;
