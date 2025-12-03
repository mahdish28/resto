import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes, FaUtensils } from 'react-icons/fa';

const Navbar = () => {
  const [nav, setNav] = useState(false);

  const links = [
    { id: 1, link: 'home', path: '/' },
    { id: 2, link: 'menu', path: '/menu' },
    { id: 3, link: 'about', path: '/about' },
    { id: 4, link: 'services', path: '/services' },
    { id: 5, link: 'contact', path: '/contact' },
  ];

  return (
    <div className="flex justify-between items-center w-full h-20 px-4 text-white bg-black fixed z-50 shadow-lg">
      {/* Logo Section */}
      <div className="flex items-center gap-2">
        <FaUtensils className="text-primary text-2xl" />
        <h1 className="text-3xl font-bold ml-2 text-primary font-signature">JustBite</h1>
      </div>

      {/* Desktop Links */}
      <ul className="hidden md:flex">
        {links.map(({ id, link, path }) => (
          <li key={id} className="px-4 cursor-pointer capitalize font-medium hover:text-primary duration-200">
            <Link to={path}>{link}</Link>
          </li>
        ))}
      </ul>

      {/* Mobile Hamburger Icon */}
      <div onClick={() => setNav(!nav)} className="cursor-pointer pr-4 z-10 md:hidden hover:text-primary">
        {nav ? <FaTimes size={30} /> : <FaBars size={30} />}
      </div>

      {/* Mobile Menu Drawer */}
      {nav && (
        <ul className="flex flex-col justify-center items-center absolute top-0 left-0 w-full h-screen bg-black/95 text-white backdrop-blur-sm">
          {links.map(({ id, link, path }) => (
            <li key={id} className="px-4 cursor-pointer capitalize py-6 text-4xl hover:text-primary duration-300">
              <Link onClick={() => setNav(false)} to={path}>{link}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Navbar;