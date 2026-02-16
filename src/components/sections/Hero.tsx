"use client";

import React from 'react';
import { HYPERNOVA_DATA } from '@/data/content';

const Hero = () => {
    const { video, title, subtitle } = HYPERNOVA_DATA.hero;

    return (
        <section className="relative w-full h-screen overflow-hidden bg-black">
            {/* Video Background */}
            <div className="absolute inset-0 w-full h-full">
                <video
                    className="w-full h-full object-cover hidden md:block" // Desktop video
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster={video.poster}
                    src={video.src}
                />
                <video
                    className="w-full h-full object-cover block md:hidden" // Mobile video
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster={video.posterMob}
                    src={video.srcMob}
                />
                {/* Overlay for contrast */}
                <div className="absolute inset-0 bg-black/20" />
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 w-full h-full flex flex-col justify-end items-start pb-24 px-8 md:px-16">
                <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none mb-4 max-w-4xl">
                    {title}
                </h1>
                <p className="text-white/60 text-lg md:text-2xl font-medium tracking-wide">
                    {subtitle}
                </p>
            </div>
        </section>
    );
};

export default Hero;
