import React, { useState } from 'react'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(null);

  return (
    <nav className='fixed w-full px-6 py-10 bg-white lg:px-20 lg:pt-20 lg:text-slate-500 lg:font-medium'>
      <div className='flex flex-row justify-between items-center'>
        <img src="/images/logo.svg" alt="" className='lg:px-6'/>
        <button className='cursor pointer z-50 lg:hidden'>
            <img 
            onClick={()=>setIsOpen(!isOpen)}
            src={isOpen ? "/images/icon-menu-close.svg" : "/images/icon-menu.svg" } alt="" />
        </button>
        
        <div className={`fixed z-40 top-0 right-0 h-full w-64 bg-white transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"} lg:translate-x-0 lg:w-auto lg:static`}>
            <ul className='py-40 px-6 text-xl lg:flex lg:gap-10 lg:py-0'>
                <li className='pb-4 lg:pb-0 hover:text-red-400 cursor-pointer'>Home</li>
                <li className='pb-4 lg:pb-0 hover:text-red-400 cursor-pointer'>New</li>
                <li className='pb-4 lg:pb-0 hover:text-red-400 cursor-pointer'>Popular</li>
                <li className='pb-4 lg:pb-0 hover:text-red-400 cursor-pointer'>Trending</li> 
                <li className='pb-4 lg:pb-0 hover:text-red-400 cursor-pointer'>Categories</li>
            </ul>
        </div>
      </div>

      {isOpen && (
        <div
        className='fixed inset-0 bg-black opacity-40 z-30'
        onClick={()=>setIsOpen(false)}>
        </div>
      )}
    </nav>
  )
}

export default Navbar
