import { motion } from 'framer-motion'
import React from 'react'

const MovieCard = ({movie}) => {
  
 
  const ratingColor = movie.rating>=8 ? "text-green-500": "text-red-500"
  return (
     <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300 }} className='bg-white shadow-lg rounded-xl w-[90%] sm:w-[400px] md:w-[350px] lg:w-[300px] p-4 mx-auto mt-10 hover:scale-105 transition-transform duration-300'>
      <img src={movie.image} alt={movie.title} className='w-full h-[400px] object-cover rounded-lg' />
      <h2 className='text-xl font-bold mt-3 text-gray-800'>{movie.title}</h2>
      <p className='mt-2 text-sm text-gray-600'>{movie.description}</p>
      <p className='mt-3 font-semibold'><span className={ratingColor}>{movie.rating}</span>/10</p>
      <div className='flex justify-center'>
      <button className='bg-blue-600 text-white mt-4 px-4 py-2 rounded-md hover:bg-blue-700 transition-all duration-300'>Watch Now</button>
    </div>
    </motion.div>
  )
}

export default MovieCard