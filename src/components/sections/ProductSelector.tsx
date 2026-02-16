"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { HYPERNOVA_DATA } from '@/data/content';

const ProductSelector = () => {
    const [selectedColor, setSelectedColor] = useState<'black' | 'sand'>('black');

    const variants = HYPERNOVA_DATA.canvasBkg.colorVariant;

    return (
        <section id="product-selector" className="w-full min-h-screen bg-zinc-950 flex flex-col items-center justify-center py-24 relative overflow-hidden">

            {/* Background Image based on selection */}
            <div className="absolute inset-0 z-0 transition-opacity duration-700">
                <div className={`absolute inset-0 w-full h-full transition-opacity duration-700 ${selectedColor === 'black' ? 'opacity-100' : 'opacity-0'}`}>
                    <Image
                        src={variants.black.startsWith('/') ? `${variants.black}.jpg` : `${variants.black}.jpg?hyperbypass=ok`}
                        alt="Black Wayfarer"
                        fill
                        className="object-cover opacity-40"
                    />
                </div>
                <div className={`absolute inset-0 w-full h-full transition-opacity duration-700 ${selectedColor === 'sand' ? 'opacity-100' : 'opacity-0'}`}>
                    <Image
                        src={variants.sand.startsWith('/') ? `${variants.sand}.jpg` : `${variants.sand}.jpg?hyperbypass=ok`}
                        alt="Sand Wayfarer"
                        fill
                        className="object-cover opacity-40"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-zinc-950" />
            </div>

            <div className="relative z-10 flex flex-col items-center gap-12 text-center px-6">
                <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
                    Choose Your Style
                </h2>

                <div className="flex gap-8">
                    <button
                        onClick={() => setSelectedColor('black')}
                        className={`group flex flex-col items-center gap-3 transition-all ${selectedColor === 'black' ? 'scale-110' : 'opacity-50 hover:opacity-100'}`}
                    >
                        <div className={`w-16 h-16 rounded-full bg-black border-2 ${selectedColor === 'black' ? 'border-white' : 'border-zinc-700 group-hover:border-zinc-500'}`} />
                        <span className="text-white text-sm font-medium tracking-widest uppercase">Black</span>
                    </button>

                    <button
                        onClick={() => setSelectedColor('sand')}
                        className={`group flex flex-col items-center gap-3 transition-all ${selectedColor === 'sand' ? 'scale-110' : 'opacity-50 hover:opacity-100'}`}
                    >
                        <div className={`w-16 h-16 rounded-full bg-[#E5D0B1] border-2 ${selectedColor === 'sand' ? 'border-white' : 'border-zinc-700 group-hover:border-zinc-500'}`} />
                        <span className="text-white text-sm font-medium tracking-widest uppercase">Sand</span>
                    </button>
                </div>

                <div className="mt-8 flex flex-col gap-4">
                    <p className="text-zinc-400 text-lg">
                        Lumina Exclusive Collection
                    </p>
                    <button className="bg-white text-black px-12 py-4 rounded-full text-xl font-bold hover:bg-gray-200 transition-colors">
                        Shop Now
                    </button>
                </div>
            </div>
        </section>
    );
};

export default ProductSelector;
