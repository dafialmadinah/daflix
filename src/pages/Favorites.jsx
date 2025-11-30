import React from 'react'

const Favorites = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-[60vh] text-center'>
        <div className='bg-white/5 backdrop-blur-lg rounded-3xl p-12 border border-white/10 max-w-md mx-auto'>
          <div className='text-6xl mb-6'>💔</div>
          <h1 className='text-3xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent'>
            No Favorite Movies Yet
          </h1>
          <p className='text-white/70 text-lg mb-8 leading-relaxed'>
            Start exploring our movie collection and add your favorites to see them here!
          </p>
          <button 
            onClick={() => window.location.href = '/'}
            className='px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-200 font-medium text-white shadow-lg hover:shadow-xl hover:scale-105'
          >
            🎬 Browse Movies
          </button>
        </div>
    </div>
  )
}

export default Favorites