import React, { useEffect } from 'react'
import { useState } from 'react'
import logo from '../assets/logo.jpg'
import { Menu } from "lucide-react";

const NavBar = () => {

    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    }

  

  return (
    <>
      {isMobile ? (
        <div className="nav-bar flex-col  p-5 bg-red-500 text-white">
          <Menu size={14} onClick={toggleMenu} className='cursor-pointer'/>
          {
            isOpen && <div>

              <div className="logo">
            <img src={logo} alt="logo" className="w-12 h-12 rounded-md" />
          </div>
          <ul className="flex-col gap-10 font-bold cursor-pointer items-center">
            <li>Home</li>
            <li>About</li>
            <li>Projects</li>
            <li>Skills</li>
            <li>Contact</li>
            <li>Login</li>
          </ul>
          </div>
            
          }
        </div>
      ) : (
        <div className="nav-bar flex justify-between p-5 bg-yellow-500 text-white">
          <div className="logo">
            <img src={logo} alt="logo" className="w-12 h-12 rounded-md" />
          </div>
          <ul className="flex gap-10 font-bold cursor-pointer items-center">
            <li>Home</li>
            <li>About</li>
            <li>Projects</li>
            <li>Skills</li>
            <li>Contact</li>
            <li>Login</li>
          </ul>
        </div>
      )}
    </>
  );
}

export default NavBar