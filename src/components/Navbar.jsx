import React, { useState } from 'react'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(null);

  return (
    <nav className='fixed w-full px-6 py-10 bg-white'>
      <div className='flex flex-row justify-between items-center'>
        <img src="/images/logo.svg" alt="" />
        <button className='cursor pointer z-50'>
            <img 
            onClick={()=>setIsOpen(!isOpen)}
            src={isOpen ? "/images/icon-menu-close.svg" : "/images/icon-menu.svg" } alt="" />
        </button>
        
        <div className={`fixed z-40 top-0 right-0 h-full w-64 bg-white transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
            <ul className='py-40 px-6 text-xl'>
                <li className='pb-4'>Home</li>
                <li className='pb-4'>New</li>
                <li className='pb-4'>Popular</li>
                <li className='pb-4'>Trending</li> 
                <li className='pb-4'>Categories</li>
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
