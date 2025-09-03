"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { title: "Crop Search", href: "/demo" },
    { title: "Nurseries", href: "/demo" },
    { title: "Guides", href: "/demo" },
    { title: "Experts", href: "/demo" },
  ];

  const menuVariants = {
    closed: {
      x: "100%",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40,
      },
    },
    open: {
      x: 0,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40,
      },
    },
  };

  const linkVariants = {
    closed: { opacity: 0, y: -10 },
    open: { opacity: 1, y: 0 },
  };
  
  const containerVariants = {
    open: {
        transition: {
            staggerChildren: 0.07,
            delayChildren: 0.2,
        }
    },
    closed: {
        transition: {
            staggerChildren: 0.05,
            staggerDirection: -1
        }
    }
  }


  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <Leaf className="w-8 h-8 text-green-600" />
          <span className="text-2xl font-bold text-gray-800">Agroseed+</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.title}>
                <a
                  href={link.href}
                  className="text-gray-600 font-medium hover:text-green-600 transition-colors"
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <button className="text-gray-600 font-medium hover:text-green-600 transition-colors">
              Log In
            </button>
            <button className="bg-green-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-green-700 transition-colors shadow-sm hover:shadow-md">
              Sign Up Free
            </button>
          </div>
        </div>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-gray-700 focus:outline-none">
            <Menu className="w-7 h-7" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 bg-white/95 backdrop-blur-xl h-screen md:hidden p-6 z-50"
          >
            <div className="flex justify-between items-center mb-12">
                <a href="#" className="flex items-center gap-2">
                    <Leaf className="w-8 h-8 text-green-600" />
                    <span className="text-2xl font-bold text-gray-800">KrishiMitra</span>
                </a>
                <button onClick={toggleMenu} className="text-gray-700">
                    <X className="w-7 h-7" />
                </button>
            </div>
            
            <motion.ul 
                className="flex flex-col items-center gap-y-8"
                variants={containerVariants}
                initial="closed"
                animate="open"
            >
              {navLinks.map((link) => (
                <motion.li key={link.title} variants={linkVariants}>
                  <a href={link.href} className="text-2xl font-semibold text-gray-700" onClick={toggleMenu}>
                    {link.title}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
            
            <div className="absolute bottom-10 left-0 right-0 px-6 flex flex-col gap-4">
                 <button className="text-gray-600 font-medium border-2 border-gray-300 w-full py-3 rounded-full text-lg">
                    Log In
                </button>
                <button className="bg-green-600 text-white w-full py-3 rounded-full font-semibold text-lg hover:bg-green-700 transition-colors">
                    Sign Up Free
                </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
