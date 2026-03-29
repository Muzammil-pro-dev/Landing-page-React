import React, { useState } from 'react';
import { FiLayers, FiMenu, FiX, FiArrowRight } from 'react-icons/fi';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menu = ['Home', 'Features', 'Pricing', 'Contact'];

  return (
    <header className="text-gray-600 body-font bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-[100]">
      <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center justify-between">
        <a className="flex title-font font-black items-center text-indigo-600 mb-4 md:mb-0 cursor-pointer">
          <FiLayers size={30} className="p-1.5 bg-indigo-100 rounded-lg" />
          <span className="ml-3 text-2xl tracking-tighter text-gray-900">Landing Page</span>
        </a>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-700 focus:outline-none mb-4">
          {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>

        <nav className={`${isOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row w-full md:w-auto items-center text-base justify-center transition-all duration-300`}>
          {menu.map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="mr-0 md:mr-8 hover:text-indigo-600 font-bold py-2 md:py-0 w-full md:w-auto text-center border-b md:border-none border-gray-100 uppercase text-sm tracking-widest">
              {item}
            </a>
          ))}
          <button className="md:hidden w-full mt-4 bg-indigo-600 text-white py-3 rounded-xl font-bold">Get Started</button>
        </nav>

        <button className="hidden md:inline-flex items-center bg-indigo-600 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-700 rounded-full text-white font-bold transition-all transform active:scale-95 shadow-lg shadow-indigo-100">
          Get Started <FiArrowRight className="ml-2" />
        </button>
      </div>
    </header>
  );
};

export default Navbar;