import React from 'react'
import MovieCard from './MovieCard'
import Movies from '../data/Movies'

const MovieList = () => {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6'>
        {Movies.map((movie)=>(
        <MovieCard key={movie.id} movie={movie}/>
    ))}
        </div>
  )
}

export default MovieList