import React from 'react'

const Spinner = () => {
  return (
    <div className='flex flex-col flex-wrap justify-center items-center gap-2 mx-auto'>
      
      <div className='spinner'></div>
      <p className='font-semibold text-2xl'>Loading...</p>

    </div>
  )
}

export default Spinner
