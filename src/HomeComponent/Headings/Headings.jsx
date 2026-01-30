import React from 'react'


function Headings(props) {
  return (
    <>
    <div className='w-fit mx-auto'>
        <h1 className='md:text-5xl text-[2.5rem] font-bold'>
        <span className='text-orange-600'>{props.highlight}</span>  <span className='text-green-800'>{props.heading}</span>
        </h1>
        <div className='w-34 h-1 bg-orange-300 md:mt-6 mt-3 ml-auto'></div>
    </div>
      
    </>
  )
}

export default Headings

