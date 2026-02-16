"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { HYPERNOVA_DATA, type ContentItem } from '@/data/content';

// Removed inline interfaces as they are now in content.ts

interface SectionProps {
    id: keyof typeof HYPERNOVA_DATA.menu; // Ensure id matches menu keys
    titleOverride?: string;
    children?: React.ReactNode;
    className?: string; // Allow custom classes like sticky or z-index
    fullWidth?: boolean; // Allow full width content
}

const Section: React.FC<SectionProps> = ({ id, titleOverride, children, className, fullWidth }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Lock body scroll when modal is open
    React.useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isModalOpen]);

    const sectionData = HYPERNOVA_DATA.details[id];
    const menuData = HYPERNOVA_DATA.menu[id];
    const bgImageBase = HYPERNOVA_DATA.canvasBkg.sections[id];

    // Construct high-res BG image URL (assuming desktop for now)
    // The content.ts has "https.../Display", likely need extension or it's a base name.
    // Looking at content.ts, canvasBkg entries don't have extensions.
    // I will try appending .jpg as seen in other assets
    // Update: check if it's a local path or remote
    const isLocal = bgImageBase?.startsWith('/');
    const bgImage = bgImageBase ? (isLocal ? bgImageBase : `${bgImageBase}.jpg`) : null;

    if (!sectionData) return null;

    return (
        <section id={id} className={`relative min-h-screen w-full bg-zinc-900 text-white ${className || ''}`}>
            {/* Sticky Background */}
            <div className="sticky top-0 w-full h-screen overflow-hidden z-0">
                {bgImage && (
                    <div className="absolute inset-0 w-full h-full">
                        <Image
                            src={bgImage?.startsWith('/') ? bgImage : `${bgImage}?hyperbypass=ok`}
                            alt={menuData?.title || "Background"}
                            fill
                            className={`object-cover ${(id === 'section-1' || id === 'section-new' || id === 'section-new-2' || id === 'section-new-3') ? 'opacity-100' : 'opacity-50'}`}
                            priority
                        />
                        {/* Overlay - hidden for section-1 and duplicates */}
                        {(id !== 'section-1' && id !== 'section-new' && id !== 'section-new-2' && id !== 'section-new-3') && (
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-900/50 to-zinc-900" />
                        )}
                    </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    {/* Big Center Title - Hidden for section-1 and duplicates */}
                    {(id !== 'section-1' && id !== 'section-new' && id !== 'section-new-2' && id !== 'section-new-3') && (
                        <h2 className="text-4xl md:text-8xl font-bold text-white/10 uppercase tracking-tighter">
                            {titleOverride || menuData?.title}
                        </h2>
                    )}
                </div>

                {/* Bottom Left Content - Only for section-1 and duplicates */}
                {(id === 'section-1' || id === 'section-new' || id === 'section-new-2' || id === 'section-new-3') && (
                    <div className="absolute z-10 w-full h-full flex flex-col justify-end items-start pb-32 px-8 md:px-16 pointer-events-none">
                        <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none mb-4 max-w-4xl drop-shadow-lg">
                            {menuData?.title}
                        </h1>
                        <p className="text-white/80 text-lg md:text-2xl font-medium tracking-wide drop-shadow-md mb-8">
                            Tabiiy ingredientlar. Nafis natija.
                        </p>
                        {sectionData.cta && (
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="bg-transparent border border-white/30 text-white px-8 py-3 rounded-full text-base font-semibold hover:bg-white/10 transition-colors pointer-events-auto"
                            >
                                {sectionData.cta.label}
                            </button>
                        )}
                        {!sectionData.cta && (
                            <button
                                className="bg-transparent border border-white/30 text-white px-8 py-3 rounded-full text-base font-semibold hover:bg-white/10 transition-colors pointer-events-auto"
                            >
                                Shop
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Scrolling Content */}
            {/* Scrolling Content - Hidden for section-1 (In-lens display) and duplicates as requested for clean look */}
            <div className={`relative z-10 w-full ${fullWidth ? '' : 'max-w-7xl mx-auto px-6'} pt-24 pb-0 flex flex-col gap-24 md:gap-48`}>
                {(id !== 'section-1' && id !== 'section-new' && id !== 'section-new-2' && id !== 'section-new-3') && sectionData.content.map((item: ContentItem, index: number) => (
                    <div
                        key={index}
                        className={`flex flex-col md:flex-row gap-12 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''
                            }`}
                    >
                        {/* Asset Side */}
                        <div className="w-full md:w-1/2 relative bg-zinc-800 rounded-2xl overflow-hidden shadow-2xl aspect-square md:aspect-[4/3]">
                            {item.asset.type === 'video' ? (
                                <video
                                    className="w-full h-full object-cover"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    src={item.asset.src}
                                    poster={item.asset.poster}
                                />
                            ) : (
                                <Image
                                    src={item.asset.src}
                                    alt={item.asset.alt || item.title}
                                    fill
                                    className="object-cover"
                                />
                            )}
                        </div>

                        {/* Text Side */}
                        <div className="w-full md:w-1/2 flex flex-col items-start gap-6 p-4">
                            <span className="text-zinc-400 font-medium uppercase tracking-wider text-sm">
                                {item.subTitle}
                            </span>
                            <h3 className="text-3xl md:text-5xl font-bold leading-tight">
                                {item.title}
                            </h3>
                            <p className="text-zinc-300 text-lg leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: item.description }}
                            />
                        </div>
                    </div>
                ))}

                {children}

                {/* CTA Bar - Only show for sections NOT in the specialized list (since they handle CTA in sticky bg) */}
                {(id !== 'section-1' && id !== 'section-new' && id !== 'section-new-2' && id !== 'section-new-3') && sectionData.cta && (
                    <div className="sticky bottom-12 left-1/2 -translate-x-1/2 z-40 w-[90%] md:w-[40%] flex items-center justify-between p-2 pl-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full shadow-2xl mx-auto">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center overflow-hidden border border-white/10">
                                <Image
                                    src={menuData.img}
                                    alt="Icon"
                                    width={32}
                                    height={32}
                                    className="object-cover opacity-80"
                                />
                            </div>
                            <span className="text-white font-medium text-sm md:text-base tracking-wide">{menuData.title}</span>
                        </div>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="bg-white text-black px-6 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors"
                        >
                            {sectionData.cta?.label}
                        </button>
                    </div>
                )}
            </div>
            {/* Modal */}
            {
                isModalOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 animate-in fade-in duration-200">
                        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
                        <div className="relative z-10 w-full max-w-4xl max-h-[85vh] bg-zinc-900/80 backdrop-blur-3xl border border-white/20 rounded-2xl flex flex-col overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
                            {/* Modal Header */}
                            <div className="flex items-center justify-between p-4 md:p-6 border-b border-white/10 shrink-0">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg overflow-hidden relative border border-white/10">
                                        <Image
                                            src={menuData.img}
                                            alt="Icon"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <h3 className="text-white font-bold text-xl">{menuData.title}</h3>
                                </div>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="text-zinc-400 hover:text-white transition-colors p-2"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            {/* Modal Content */}
                            <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-16">
                                {sectionData.content.map((item, idx) => (
                                    <div key={idx} className="flex flex-col gap-6">
                                        <div className="space-y-2">
                                            <h4 className="text-2xl md:text-4xl font-bold text-white tracking-tight">{item.title}</h4>
                                            <p className="text-zinc-400 text-sm md:text-base font-medium uppercase tracking-wider">{item.subTitle}</p>
                                        </div>

                                        <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-zinc-800 border border-white/5 shadow-lg">
                                            {item.asset.type === 'video' ? (
                                                <video
                                                    className="w-full h-full object-cover"
                                                    autoPlay
                                                    loop
                                                    muted
                                                    playsInline
                                                    src={item.asset.src}
                                                />
                                            ) : (
                                                <Image
                                                    src={item.asset.src}
                                                    alt={item.title}
                                                    fill
                                                    className="object-cover"
                                                />
                                            )}
                                        </div>

                                        <p className="text-zinc-300 text-base md:text-lg leading-relaxed max-w-3xl" dangerouslySetInnerHTML={{ __html: item.description }} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )
            }
        </section>
    );
};

export default Section;
