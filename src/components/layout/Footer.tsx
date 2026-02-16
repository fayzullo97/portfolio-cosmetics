import React from 'react';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="w-full bg-zinc-950 text-zinc-500 py-12 px-6">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex flex-col gap-2">
                    <Link href="/" className="block relative w-[100px] h-[24px]">
                        <img
                            src="/logo.f331bda.svg"
                            alt="Lumina Logo"
                            className="w-full h-full object-contain brightness-0 invert"
                        />
                    </Link>
                    <p className="text-sm">
                        Ushbu veb-sayt tijoriy maqsadlarda yaratilmagan
                    </p>
                </div>

                <div className="flex gap-8 text-sm font-medium">
                    <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                    <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    <Link href="#" className="hover:text-white transition-colors">Contact Support</Link>
                </div>

                <div className="text-xs">
                    © {new Date().getFullYear()} Bloom. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
