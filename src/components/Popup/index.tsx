import React, { useEffect, useState } from 'react'

export const Popup = ({ showPopup, closePopup, children }: { showPopup: boolean, closePopup: () => void, children: React.ReactNode}) => {
    useEffect(() => {
        if (showPopup) {
            document.body.classList.add('overflow-hidden')
        } else {
            document.body.classList.remove('overflow-hidden')
        }

        // Cleanup function: This runs if the component is destroyed
        // It ensures the scrollbar comes back no matter what
        return () => {
            document.body.classList.remove('overflow-hidden')
        };
    }, [showPopup]);
    
    // If showPopup is false, render nothing
    if (!showPopup) {
        return null;
    }

    return (
    <div 
        className="transition-all duration-500 ease-in-out fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
    >
        {/* The Box */}
        <div 
        className="relative w-full max-w-lg scale-100 rounded-3xl bg-white p-8 shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
        >
            {/* Children content */}
            <div className="text-gray-900">
                {children}
            </div>

            <a 
                href = "http://10.16.136.16/"
                className="mt-6 flex items-center justify-center rounded-xl bg-[#263ea0] py-3 font-bold text-white transition-colors hover:bg-[#d2ae36] hover:text-[#263ea0]"
            >
                Continue
            </a>

            {/* Optional "X" button in corner */}
            <button 
                onClick={closePopup}
                className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
            >
                ✕
            </button>
        </div>
    </div>
    );
};
