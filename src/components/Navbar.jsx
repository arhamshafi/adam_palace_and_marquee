"use client"
import React, { useContext, useEffect, useRef } from 'react'
import { App_context } from '../context'
import { FaBars } from "react-icons/fa6";
import {
    HomeIcon,
    InformationCircleIcon,
    PhotoIcon,
    ClipboardDocumentListIcon,
    PhoneIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

function Navbar() {
    const { nav, set_nav, menu, set_menu } = useContext(App_context)
    const menuRef = useRef(null);

    const navItems = [
        { label: "home", icon: HomeIcon },
        { label: "about us", icon: InformationCircleIcon },
        { label: "gallery", icon: PhotoIcon },
        { label: "menu", icon: ClipboardDocumentListIcon },
        { label: "contact", icon: PhoneIcon }
    ]

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                set_menu(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <nav className='w-full h-[65px] sm:h-[75px] flex items-center justify-between px-4 sm:px-6 lg:px-8 fixed top-0 left-0 z-50 bg-gray-100 shadow-lg shadow-gray-300/50 border-b border-gray-200'>

            {/* Logo Section */}
            <div className='flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity'
                onClick={() => set_nav('home')}>
                <div className='w-10 h-10 sm:w-11 sm:h-11 bg-white rounded-full p-1.5 shadow-md'>
                    <img
                        src="/adam.png"
                        className='w-full h-full object-contain'
                        alt="Adam Palace Logo"
                    />
                </div>
                <div className='flex flex-col hideAt450 leading-tight'>
                    <h1 className='text-lg sm:text-xl font-bold text-gray-900 tracking-tight'>
                        ADAM PALACE
                    </h1>
                    <h1 className='text-xs sm:text-sm italic text-amber-700 font-medium mt-[-2px] tracking-wide'>
                        & MARQUEE
                    </h1>
                </div>
            </div>

            {/* Desktop Navigation */}
            <div className='hidden lg:block'>
                <ul className='flex items-center gap-1 bg-white backdrop-blur-sm px-4 py-2 rounded-xl shadow-sm border border-gray-200'>
                    {navItems.map((navItem, idx) => (
                        <li key={idx}>
                            <button
                                onClick={() => set_nav(navItem.label)}
                                className={`relative px-4 py-2 text-sm cursor-pointer font-medium transition-all duration-200 rounded-lg mx-1
                                    ${nav === navItem.label
                                        ? 'text-gray-900 bg-gray-50 shadow-inner'
                                        : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                                    }`}
                            >
                                <span className='uppercase tracking-wide'>
                                    {navItem.label}
                                </span>
                                {nav === navItem.label && (
                                    <div className='absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 h-0.5 bg-amber-600 rounded-full' />
                                )}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* CTA Buttons */}
            <div className='flex items-center gap-3 relative'>
                <button
                    onClick={() => set_menu(prev => !prev)}
                    className='py-2 sm:py-2.5 rounded-lg block lg:hidden text-sm sm:text-lg cursor-pointer px-1.5 sm:px-2.5 bg-gradient-to-br from-gray-800 to-black text-white hover:shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] hover:shadow-gray-900/20'
                >
                    <FaBars />
                </button>

                {/* Desktop Book Now Button */}
                <button onClick={() => toast.success("This Feature is Under Development")} className='hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-gradient-to-r from-gray-900 to-black text-white text-sm font-semibold rounded-lg hover:shadow-xl hover:shadow-gray-900/20 cursor-pointer transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] group relative overflow-hidden'>
                    <span className='relative z-10 flex items-center gap-2'>
                        <svg className='w-4 h-4' fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        BOOK NOW
                    </span>
                    <div className='absolute inset-0 bg-gradient-to-r from-amber-700/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
                </button>

                {/* drop down menu */}

                <div ref={menuRef} className={`fixed right-5 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-100 py-3 z-50 transition-all duration-150 ease-in-out ${menu ? "opacity-100 top-20 visible " : "opacity-0 top-18 invisible"} `}>
                    {navItems.map((item, idx) => (
                        <button
                            key={idx}
                            onClick={() => {
                                set_nav(item.label);
                                set_menu(false);
                            }}
                            className='w-full flex items-center gap-3 cursor-pointer px-4 py-3 text-gray-700 hover:bg-amber-50 hover:text-amber-800 transition-colors group'
                        >
                            <item.icon className='w-5 h-5 text-gray-400 group-hover:text-amber-600' />
                            <span className='font-medium uppercase tracking-wide text-sm'>
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>


                {/* Mobile Book Now Button */}
                <button onClick={() => toast.success("This Feature is Under Development")} className='sm:hidden cursor-pointer inline-flex items-center justify-center px-3 py-2 bg-gray-900 text-white text-xs font-semibold rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 active:scale-95'>
                    <svg className='w-3 h-3 mr-1' fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    BOOK
                </button>
            </div>

        </nav>
    )
}

export default Navbar