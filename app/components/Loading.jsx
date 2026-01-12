"use client";

import React from "react";

export default function Loading({ size = "md", fullScreen = false }) {
    const sizes = {
        sm: "w-8 h-8",
        md: "w-12 h-12",
        lg: "w-16 h-16",
    };

    const spinner = (
        <div className="relative">
            <div className={`${sizes[size]} border-4 border-gray-200 border-t-teal-600 rounded-full animate-spin`} />
            <div className="absolute inset-0 flex items-center justify-center">
                <div className={`${sizes[size]} scale-75 border-4 border-gray-100 border-t-teal-400 rounded-full animate-spin`} style={{ animationDirection: "reverse" }} />
            </div>
        </div>
    );

    if (fullScreen) {
        return (
            <div className="fixed inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center z-50">
                <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
                    {spinner}
                    <p className="text-slate-700 mt-3 text-center">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center p-8">
            {spinner}
        </div>
    );
}
