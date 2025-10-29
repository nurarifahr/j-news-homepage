import React from 'react'

const Part = () => {
  return (
    <div className='px-6 py-15 md:grid md:grid-cols-2 md:gap-10 lg:px-20 lg:grid lg:grid-cols-3 lg:py-5'>
      <div className='flex flex-row gap-8 items-center'>
        <img src="/images/image-retro-pcs.jpg" alt="" />
        <div className=''>
            <h1 className='text-6xl font-bold text-red-400'>01</h1>
            <h2 className='py-5 text-3xl font-extrabold md:text-xl lg:text-2xl hover:text-red-400 cursor-pointer'>Reviving Retro PCs</h2>
            <p className='text-2xl text-slate-500 font-medium leading-relaxed md:text-lg lg:text-xl'>What happens when old PCs are given modern upgrades?</p>
        </div>
      </div>

      <div className='flex flex-row gap-8 items-center mt-15 md:mt-0'>
        <img src="/images/image-top-laptops.jpg" alt="" />
        <div className=''>
            <h1 className='text-6xl font-bold text-red-400'>02</h1>
            <h2 className='py-5 text-3xl font-extrabold md:text-xl lg:text-2xl hover:text-red-400 cursor-pointer'>Top 10 Laptops of 2022</h2>
            <p className='text-2xl text-slate-500 font-medium leading-relaxed md:text-lg lg:text-xl'>Our best picks for various needs and budgets.</p>
        </div>
      </div>

      <div className='flex flex-row gap-8 items-center mt-15 mb-10 md:mt-0 md:mb-0'>
        <img src="/images/image-gaming-growth.jpg" alt="" />
        <div className=''>
            <h1 className='text-6xl font-bold text-red-400'>03</h1>
            <h2 className='py-5 text-3xl font-extrabold md:text-xl lg:text-2xl hover:text-red-400 cursor-pointer'>The Growth of Gaming</h2>
            <p className='text-2xl text-slate-500 font-medium leading-relaxed md:text-lg lg:text-xl'>How the pandemic has sparked fresh opportunities.</p>
        </div>
      </div>
    </div>
  )
}

export default Part
