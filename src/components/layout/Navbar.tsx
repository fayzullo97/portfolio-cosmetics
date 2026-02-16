"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HYPERNOVA_DATA } from '@/data/content';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const menuItems = Object.entries(HYPERNOVA_DATA.menu).map(([key, value]) => ({
        id: key,
        label: value.title,
        href: value.isAnchor ? `#${value.url}` : value.url,
    }));

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 items-center">
                {/* Left filler to balance center logo if needed, or just empty if button is on right */}
                <div className="hidden md:block"></div>

                {/* Center Logo */}
                <div className="flex justify-center">
                    <Link href="/" className="block relative w-[120px] h-[30px]">
                        <Image
                            src="/logo.f331bda.svg"
                            alt="Lumina Logo"
                            fill
                            className="object-contain brightness-0 invert"
                        />
                    </Link>
                </div>

                {/* Right Button */}
                <div className="flex justify-end">
                    <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
                        Xarid qilish
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
