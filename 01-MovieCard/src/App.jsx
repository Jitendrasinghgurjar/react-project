import React from 'react'

import MovieList from './components/MovieList'

const App = () => {
  return (
    <div className='flex flex-wrap justify-center gap-6 p-6 bg-gray-100 min-h-screen'>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-center text-blue-500 mb-10 ">
         Movie Gallery
      </h1>
     
      <MovieList/>

    </div>
  )
}

export default App