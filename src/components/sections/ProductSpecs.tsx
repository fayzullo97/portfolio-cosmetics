"use client";

import React from 'react';
import { HYPERNOVA_DATA } from '@/data/content';

const ProductSpecs: React.FC = () => {
    const specs = HYPERNOVA_DATA.productSpecs;

    if (!specs) return null;

    // Group keys for layout if needed, or just map through all keys
    const specKeys = Object.keys(specs) as Array<keyof typeof specs>;

    return (
        <section className="relative z-20 w-full text-white py-24 md:py-32 bg-white/20 backdrop-blur-lg">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <h2 className="text-4xl md:text-6xl font-bold mb-16 tracking-tight">Product category</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-16">
                    {specKeys.map((key) => {
                        const section = specs[key];
                        return (
                            <div key={key} className="flex flex-col gap-6">
                                <h3 className="text-2xl font-bold border-b border-white/20 pb-4">{section.title}</h3>
                                <ul className="flex flex-col gap-4">
                                    {section.items.map((item: any, idx: number) => (
                                        <li key={idx} className="flex gap-4 items-start">
                                            {/* Icon Placeholder - using a simple circle or div if SVG not available */}
                                            <div className="w-10 h-10 shrink-0 rounded-full bg-white flex items-center justify-center text-xs text-black border border-white/5">
                                                {/* In a real app we'd load the SVG href here */}
                                                <span className="uppercase">{item.icon.split('_')[0]}</span>
                                            </div>
                                            <div className="flex-1">
                                                <span className="block text-xs font-bold uppercase text-black tracking-wider mb-1">{item.label}</span>
                                                <p className="text-lg text-white leading-snug" dangerouslySetInnerHTML={{ __html: item.value || "Included" }} />
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ProductSpecs;
