import React from 'react'

const Intro = () => {
  return (
    <main className='mb-20'>
      <div className='px-6 pt-30'>
        <img src="/images/image-web-3-mobile.jpg" alt="" className='' />
        <div className='mt-10'>
            <h1 className='text-7xl font-extrabold w-lg'>The Bright Future of Web 3.0?</h1>
            <div className='mt-8'>
                <p className='text-3xl text-slate-500 leading-relaxed'>We dive into the next evolution of the web that claims to put the power of the platforms back into the hands of the people. But is it really fulfilling its promise?</p>
                <button className='mt-8 py-6 px-10 bg-red-400 text-2xl font-bold tracking-[8px]'>READ MORE</button>
            </div>
        </div>
      </div>

        <div className='px-6 pt-20'>
            <div className='bg-blue-950 p-8'>
                <h1 className='text-5xl font-bold text-orange-300'>New</h1>
            <div className='mt-10 text-white tracking-wide'>
                <h2 className='text-4xl font-bold'>Hydrogen VS Electric Cars</h2>
                <p className='text-2xl text-slate-200 font-light mt-5 pb-10 border-b border-slate-200 leading-relaxed'>Wil Hydrogen-fueled cars ever catch up to EVs?</p>
            </div>
            <div className='mt-10 text-white tracking-wide'>
                <h2 className='text-4xl font-bold'>The Downsides of Al Artistry</h2>
                <p className='text-2xl text-slate-200 font-light mt-5 pb-10 border-b border-slate-200 leading-relaxed'>What are the possible adverse effects of on-demand AI image generation?</p>
            </div>
            <div className='mt-10 text-white tracking-wide'>
                <h2 className='text-4xl font-bold'>Is VC Funding Drying Up?</h2>
                <p className='text-2xl text-slate-200 font-light mt-5 leading-relaxed'>Private funding by VC firms id down 50% YOY. We take a look at what that means</p>
            </div>
            </div>
      </div>
    </main>
  )
}

export default Intro
