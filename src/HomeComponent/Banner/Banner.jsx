import React from 'react';

const Banner = ({title, bgimage}) => {
  return (
    <div>
      <div className='h-[50vh] mt-25 flex justify-center items-center bg-center bg-cover relative' 
      style={{backgroundImage:`url(${bgimage})`}}>
        <h2 className='text-5xl text-zinc-800 bg-white p-5 rounded-xl font-bold z-10 outline-2 outline-white outline-offset-4'>{title}</h2>
        <div className='bg-black/50 absolute inset-0'>
        </div>
      </div>
    </div>
  );
}

export default Banner;

